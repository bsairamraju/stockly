import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";
import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "trading_secret_key_change_me";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // --- Middleware ---
  const authenticate = (req: any, res: any, next: any) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: "No token provided" });
    
    const token = authHeader.split(" ")[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
      req.userId = decoded.userId;
      next();
    } catch (err) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // --- Auth Routes ---
  app.post("/api/auth/register", async (req, res) => {
    const { name, email, password } = req.body;
    try {
      const passwordHash = await bcrypt.hash(password, 10);
      
      // TRANSACTION: Create User + Wallet with 10,000 INR + Initial Transaction
      const user = await prisma.$transaction(async (tx) => {
        const newUser = await tx.user.create({
          data: {
            name,
            email,
            passwordHash,
          },
        });

        await tx.wallet.create({
          data: {
            userId: newUser.id,
            balance: 10000.00,
            currency: "INR",
          },
        });

        await tx.transaction.create({
          data: {
            userId: newUser.id,
            amount: 10000.00,
            transactionType: "INITIAL_FUNDING",
          }
        });

        return newUser;
      });

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
      res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
    } catch (err: any) {
      if (err.code === "P2002") return res.status(400).json({ error: "Email already exists" });
      res.status(500).json({ error: "Server error during registration" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  });

  // --- User Routes ---
  app.get("/api/user/dashboard", authenticate, async (req: any, res) => {
    try {
      const wallet = await prisma.wallet.findUnique({ where: { userId: req.userId } });
      const portfolio = await prisma.portfolio.findMany({
        where: { userId: req.userId },
        include: { asset: true }
      });

      const availableBalance = wallet?.balance || 0;
      let investedAmount = 0;
      let currentValue = 0;

      portfolio.forEach(hold => {
        investedAmount += hold.quantity * hold.averageBuyPrice;
        currentValue += hold.quantity * hold.asset.currentPrice;
      });

      res.json({
        totalWealth: availableBalance + currentValue,
        availableBalance,
        investedAmount,
        currentValue,
        totalPnl: currentValue - investedAmount,
        holdings: portfolio,
      });
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
  });

  // --- Trade Routes ---
  app.post("/api/trade/order", authenticate, async (req: any, res) => {
    const { symbol, orderType, quantity, productType } = req.body;
    
    try {
      const asset = await prisma.marketAsset.findUnique({ where: { symbol } });
      if (!asset) return res.status(404).json({ error: "Asset not found" });

      const price = asset.currentPrice;
      const totalCost = price * quantity;

      const result = await prisma.$transaction(async (tx) => {
        const wallet = await tx.wallet.findUnique({ where: { userId: req.userId } });
        if (!wallet) throw new Error("Wallet not found");

        if (orderType === "BUY") {
          if (wallet.balance < totalCost) throw new Error("Insufficient balance");
          
          // Deduct from wallet
          await tx.wallet.update({
            where: { userId: req.userId },
            data: { balance: { decrement: totalCost } }
          });

          // Add to portfolio
          const existingHolding = await tx.portfolio.findUnique({
            where: { userId_assetId: { userId: req.userId, assetId: asset.id } }
          });

          if (existingHolding) {
            const newQuantity = existingHolding.quantity + quantity;
            const newAvgPrice = (existingHolding.quantity * existingHolding.averageBuyPrice + totalCost) / newQuantity;
            await tx.portfolio.update({
              where: { id: existingHolding.id },
              data: { quantity: newQuantity, averageBuyPrice: newAvgPrice }
            });
          } else {
            await tx.portfolio.create({
              data: {
                userId: req.userId,
                assetId: asset.id,
                quantity,
                averageBuyPrice: price
              }
            });
          }

          // Log order and transaction
          const order = await tx.order.create({
            data: {
              userId: req.userId,
              assetId: asset.id,
              orderType: "BUY",
              productType,
              quantity,
              executionPrice: price,
              status: "EXECUTED"
            }
          });

          await tx.transaction.create({
            data: {
              userId: req.userId,
              amount: -totalCost,
              transactionType: "TRADE_DEDUCTION",
              referenceOrderId: order.id
            }
          });

          return { order };
        } else if (orderType === "SELL") {
          const holding = await tx.portfolio.findUnique({
            where: { userId_assetId: { userId: req.userId, assetId: asset.id } }
          });

          if (!holding || holding.quantity < quantity) throw new Error("Insufficient holdings");

          // Credit wallet
          await tx.wallet.update({
            where: { userId: req.userId },
            data: { balance: { increment: totalCost } }
          });

          // Deduct from portfolio
          if (holding.quantity === quantity) {
            await tx.portfolio.delete({ where: { id: holding.id } });
          } else {
            await tx.portfolio.update({
              where: { id: holding.id },
              data: { quantity: { decrement: quantity } }
            });
          }

          // Log order and transaction
          const order = await tx.order.create({
            data: {
              userId: req.userId,
              assetId: asset.id,
              orderType: "SELL",
              productType,
              quantity,
              executionPrice: price,
              status: "EXECUTED"
            }
          });

          await tx.transaction.create({
            data: {
              userId: req.userId,
              amount: totalCost,
              transactionType: "TRADE_CREDIT",
              referenceOrderId: order.id
            }
          });

          return { order };
        }
      });

      res.json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message || "Trade failed" });
    }
  });

  // --- Market Routes ---
  app.get("/api/market/quotes", async (req, res) => {
    const assets = await prisma.marketAsset.findMany();
    // Simulate some volatility for NIFTY/SENSEX if they exist
    const updatedAssets = assets.map(a => {
      if (a.symbol === "NIFTY 50" || a.symbol === "SENSEX") {
        const volatility = (Math.random() - 0.5) * 20;
        return { ...a, currentPrice: a.currentPrice + volatility };
      }
      return a;
    });
    res.json(updatedAssets);
  });

  // Seeds (Demo Data)
  const count = await prisma.marketAsset.count();
  if (count === 0) {
    await prisma.marketAsset.createMany({
      data: [
        { symbol: "RELIANCE", name: "Reliance Industries", currentPrice: 2450.50, exchange: "NSE" },
        { symbol: "TCS", name: "Tata Consultancy Services", currentPrice: 3820.15, exchange: "NSE" },
        { symbol: "HDFCBANK", name: "HDFC Bank", currentPrice: 1540.00, exchange: "NSE" },
        { symbol: "INFY", name: "Infosys", currentPrice: 1620.40, exchange: "NSE" },
        { symbol: "NIFTY 50", name: "Nifty 50 Index", currentPrice: 22450.00, exchange: "NSE" },
        { symbol: "SENSEX", name: "BSE Sensex Index", currentPrice: 73500.00, exchange: "BSE" },
      ]
    });
    console.log("Seeded market assets.");
  }

  // --- Vite / Production Serving ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Critical failure during server startup:", err);
  process.exit(1);
});
