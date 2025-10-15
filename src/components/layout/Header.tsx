"use client";

import { SalesTimer } from "../SalesTimer";

export const Header = () => {
  return (
    <div className="bg-bg-accent-primary sm:rounded-t-main h-[74px] min-[375px]:h-[85px] sm:h-[90px] lg:h-[103px] pt-[8px] flex flex-col gap-1 items-center">
      <p className="font-semibold leading-[130%]  text-center text-text-primary text-sm  min-[375px]:text-base sm:text-lg  md:text-xl lg:text-2xl">
        Успейте открыть пробную неделю
      </p>
      <SalesTimer />
    </div>
  );
};
