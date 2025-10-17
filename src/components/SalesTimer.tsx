"use client";
import { useEffect, useState } from "react";
import { usePurchaseStore } from "@/store/purchaseStore";
import { Timer } from "./UI";
import { TIMER_DATA } from "@/constants/TimerConstants";

export const SalesTimer = () => {
  const [count, setCount] = useState<number>(TIMER_DATA.INITIAL_TIME);
  const setIsActiveSales = usePurchaseStore((state) => state.setIsActiveSales);
  const [isWarning, setIsWarning] = useState<boolean>(false);

  const minutes = Math.floor(count / 60);
  const seconds = count % 60;

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (count === 0) {
      setIsActiveSales(false);
    }
  }, [count, setIsActiveSales]);

  useEffect(() => {
    if (count === TIMER_DATA.WARNING_TIME) {
      setIsWarning(true);
    }
  }, [count]);

  return <Timer minutes={minutes} seconds={seconds} isWarning={isWarning} />;
};
