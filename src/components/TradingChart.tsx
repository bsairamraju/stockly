import React, { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, ISeriesApi, IChartApi, CandlestickSeries, LineSeries } from 'lightweight-charts';

interface TradingChartProps {
  chartType: 'candlestick' | 'line';
}

const MOCK_DATA = [
  { time: '2024-01-01', open: 47250.00, high: 47500.00, low: 47100.00, close: 47425.50 },
  { time: '2024-01-02', open: 47425.50, high: 47680.00, low: 47350.00, close: 47550.20 },
  { time: '2024-01-03', open: 47550.20, high: 47800.00, low: 47480.00, close: 47712.40 },
  { time: '2024-01-04', open: 47712.40, high: 47920.00, low: 47650.00, close: 47840.10 },
  { time: '2024-01-05', open: 47840.10, high: 48100.00, low: 47790.00, close: 48020.50 },
  { time: '2024-01-08', open: 48020.50, high: 48250.00, low: 47950.00, close: 48145.30 },
  { time: '2024-01-09', open: 48145.30, high: 48400.00, low: 48100.00, close: 48320.70 },
  { time: '2024-01-10', open: 48320.70, high: 48550.00, low: 48220.00, close: 48480.10 },
  { time: '2024-01-11', open: 48480.10, high: 48620.00, low: 48380.00, close: 48512.20 },
  { time: '2024-01-12', open: 48512.20, high: 48750.00, low: 48450.00, close: 48680.50 },
  { time: '2024-01-15', open: 48680.50, high: 48900.00, low: 48620.00, close: 48825.30 },
  { time: '2024-01-16', open: 48825.30, high: 49100.00, low: 48780.00, close: 49010.40 },
  { time: '2024-01-17', open: 49010.40, high: 49250.00, low: 48950.00, close: 49120.60 },
  { time: '2024-01-18', open: 49120.60, high: 49380.00, low: 49080.00, close: 49280.10 },
  { time: '2024-01-19', open: 49280.10, high: 49500.00, low: 49200.00, close: 49410.50 },
  { time: '2024-01-22', open: 49410.50, high: 49300.00, low: 48800.00, close: 48950.20 },
  { time: '2024-01-23', open: 48950.20, high: 49150.00, low: 48750.00, close: 48820.40 },
  { time: '2024-01-24', open: 48820.40, high: 49000.00, low: 48550.00, close: 48650.10 },
  { time: '2024-01-25', open: 48650.10, high: 48850.00, low: 48480.00, close: 48580.30 },
  { time: '2024-01-29', open: 48580.30, high: 48780.00, low: 48400.00, close: 48610.50 },
  { time: '2024-01-30', open: 48610.50, high: 48500.00, low: 48200.00, close: 48245.60 },
];

export const TradingChart: React.FC<TradingChartProps> = ({ chartType }) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [chart, setChart] = useState<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<any> | null>(null);
  const [hoverData, setHoverData] = useState<any>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const newChart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: '#c2c6d6',
        fontFamily: 'Inter, system-ui, sans-serif',
      },
      grid: {
        vertLines: { color: '#f1f3f5' },
        horzLines: { color: '#f1f3f5' },
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
      crosshair: {
        mode: 0,
        vertLine: {
          color: '#0058be',
          width: 1,
          style: 2,
          labelVisible: true,
        },
        horzLine: {
          color: '#0058be',
          width: 1,
          style: 2,
          labelVisible: true,
        },
      },
      rightPriceScale: {
        borderColor: '#e6e8ea',
        visible: true,
      },
      timeScale: {
        borderColor: '#e6e8ea',
      },
    });

    setChart(newChart);

    const handleResize = () => {
      if (chartContainerRef.current) {
        newChart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        });
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(chartContainerRef.current);

    newChart.subscribeCrosshairMove((param) => {
      if (
        param.point === undefined ||
        !param.time ||
        param.point.x < 0 ||
        param.point.x > chartContainerRef.current!.clientWidth ||
        param.point.y < 0 ||
        param.point.y > chartContainerRef.current!.clientHeight
      ) {
        setHoverData(null);
      } else {
        const currentSeries = seriesRef.current;
        if (currentSeries) {
          const data = param.seriesData.get(currentSeries);
          if (data) {
            setHoverData({ ...data, time: param.time });
          }
        }
      }
    });

    return () => {
      resizeObserver.disconnect();
      newChart.remove();
    };
  }, []);

  useEffect(() => {
    if (!chart) return;

    // Clear existing series
    if (seriesRef.current) {
      chart.removeSeries(seriesRef.current);
    }

    if (chartType === 'candlestick') {
      const candlestickSeries = chart.addSeries(CandlestickSeries, {
        upColor: '#006c49',
        downColor: '#b61722',
        borderVisible: false,
        wickUpColor: '#006c49',
        wickDownColor: '#b61722',
      });
      candlestickSeries.setData(MOCK_DATA as any);
      seriesRef.current = candlestickSeries;
    } else {
      const lineSeries = chart.addSeries(LineSeries, {
        color: '#0058be',
        lineWidth: 2,
      });
      const lineData = MOCK_DATA.map(d => ({ time: d.time, value: d.close }));
      lineSeries.setData(lineData as any);
      seriesRef.current = lineSeries;
    }

    chart.timeScale().fitContent();
  }, [chart, chartType]);

  return (
    <div className="relative w-full h-full">
      {hoverData && (
        <div className="absolute top-0 left-0 z-10 p-2 bg-surface-container-lowest/80 backdrop-blur-md rounded-lg shadow-sm border border-outline-variant flex gap-4 pointer-events-none">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Date</span>
            <span className="text-xs font-bold">{hoverData.time.toString()}</span>
          </div>
          {chartType === 'candlestick' ? (
            <>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-[#006c49]">Open</span>
                <span className="text-xs font-bold">{hoverData.open.toFixed(2)}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">High</span>
                <span className="text-xs font-bold">{hoverData.high.toFixed(2)}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Low</span>
                <span className="text-xs font-bold">{hoverData.low.toFixed(2)}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-[#b61722]">Close</span>
                <span className="text-xs font-bold">{hoverData.close.toFixed(2)}</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-[#0058be]">Value</span>
              <span className="text-xs font-bold">{hoverData.value.toFixed(2)}</span>
            </div>
          )}
        </div>
      )}
      <div ref={chartContainerRef} className="w-full h-full" />
    </div>
  );
};
