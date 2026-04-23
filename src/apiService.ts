const API_BASE = "/api";

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface WalletInfo {
  totalWealth: number;
  availableBalance: number;
  investedAmount: number;
  currentValue: number;
  totalPnl: number;
  holdings: any[];
}

export const apiService = {
  getToken: () => localStorage.getItem("token"),
  setToken: (token: string) => localStorage.setItem("token", token),
  clearToken: () => localStorage.removeItem("token"),

  headers: () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  }),

  register: async (data: any) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    return res.json();
  },

  login: async (data: any) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    return res.json();
  },

  getDashboard: async (): Promise<WalletInfo> => {
    const res = await fetch(`${API_BASE}/user/dashboard`, {
      headers: apiService.headers(),
    });
    if (!res.ok) throw new Error("Failed to fetch dashboard");
    return res.json();
  },

  placeOrder: async (data: { symbol: string; orderType: "BUY" | "SELL"; quantity: number; productType: string }) => {
    const res = await fetch(`${API_BASE}/trade/order`, {
      method: "POST",
      headers: apiService.headers(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    return res.json();
  },

  getMarketQuotes: async () => {
    const res = await fetch(`${API_BASE}/market/quotes`);
    if (!res.ok) throw new Error("Failed to fetch quotes");
    return res.json();
  },
};
