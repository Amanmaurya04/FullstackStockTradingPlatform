import { useEffect, useRef, useState } from "react";
import finnhubSocket from "../services/finnhubSocket";

export default function useLivePrice(symbol, initialPrice = null) {
  const [price, setPrice] = useState(initialPrice);
  const [direction, setDirection] = useState(null);
  const prevPriceRef = useRef(initialPrice);

  useEffect(() => {
    if (!symbol) return;

    setPrice(initialPrice);
    prevPriceRef.current = initialPrice;

    const unsubscribe = finnhubSocket.subscribe(symbol, (tick) => {
      setPrice(tick.price);

      if (prevPriceRef.current != null) {
        setDirection(tick.price >= prevPriceRef.current ? "up" : "down");
      }

      prevPriceRef.current = tick.price;
    });

    return unsubscribe;
  }, [symbol]);

  return { price, direction };
}
