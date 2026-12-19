import { useEffect, useRef, useState } from "react";
import { createChart, CandlestickSeries, ColorType } from "lightweight-charts";
import finnhubSocket from "../../services/finnhubSocket";

const RESOLUTIONS = [
  { label: "1m", value: 60 },
  { label: "5m", value: 300 },
  { label: "15m", value: 900 },
];

const StockChart = ({ symbol }) => {
  const containerRef = useRef(null);
  const chartRef = useRef(null);
  const seriesRef = useRef(null);
  const lastCandleRef = useRef(null);

  const [resolution, setResolution] = useState(300);
  const [waitingForTick, setWaitingForTick] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      height: 380,
      autoSize: true,
      layout: {
        textColor: "#4b5157",
        background: { type: ColorType.Solid, color: "#ffffff" },
        fontSize: 12,
      },
      grid: {
        vertLines: { color: "#f0f1f3" },
        horzLines: { color: "#f0f1f3" },
      },
      timeScale: {
        borderColor: "#e3e5e8",
        timeVisible: true,
        secondsVisible: false,
      },
      rightPriceScale: {
        borderColor: "#e3e5e8",
      },
      crosshair: {
        mode: 0,
      },
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#1db954",
      downColor: "#eb5b3c",
      borderVisible: false,
      wickUpColor: "#1db954",
      wickDownColor: "#eb5b3c",
    });

    chartRef.current = chart;
    seriesRef.current = series;

    const handleResize = () => {
      if (containerRef.current) {
        chart.applyOptions({ width: containerRef.current.clientWidth });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!seriesRef.current) return;

    seriesRef.current.setData([]);
    lastCandleRef.current = null;
    setWaitingForTick(true);
  }, [symbol, resolution]);

  useEffect(() => {
    if (!symbol) return;

    const bucketSeconds = resolution;

    const unsubscribe = finnhubSocket.subscribe(symbol, (tick) => {
      if (!seriesRef.current) return;

      setWaitingForTick(false);

      const tickTimeSec = Math.floor(tick.timestamp / 1000);
      const bucketStart = tickTimeSec - (tickTimeSec % bucketSeconds);

      const last = lastCandleRef.current;

      if (last && last.time === bucketStart) {
        const updated = {
          ...last,
          high: Math.max(last.high, tick.price),
          low: Math.min(last.low, tick.price),
          close: tick.price,
        };
        lastCandleRef.current = updated;
        seriesRef.current.update(updated);
      } else if (!last || bucketStart > last.time) {
        const fresh = {
          time: bucketStart,
          open: last ? last.close : tick.price,
          high: tick.price,
          low: tick.price,
          close: tick.price,
        };
        lastCandleRef.current = fresh;
        seriesRef.current.update(fresh);
        chartRef.current?.timeScale().scrollToRealTime();
      }
    });

    return unsubscribe;
  }, [symbol, resolution]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "6px",
          marginBottom: "10px",
        }}
      >
        {RESOLUTIONS.map((r) => (
          <button
            key={r.value}
            onClick={() => setResolution(r.value)}
            className="order-ticket-tab"
            style={{
              background: resolution === r.value ? "#387ed1" : "#fff",
              color: resolution === r.value ? "#fff" : "#6c7076",
              borderColor: resolution === r.value ? "#387ed1" : "#e3e5e8",
            }}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="chart-container">
        {waitingForTick && (
          <div className="chart-empty-state">
            Waiting for the first live trade on {symbol}... the chart builds
            in real time from here (markets may be closed right now).
          </div>
        )}

        <div
          ref={containerRef}
          className="chart-canvas"
          style={{ display: waitingForTick ? "none" : "block" }}
        />
      </div>
    </div>
  );
};

export default StockChart;
