"use client";

import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
  type: "submit" | "reset" | "button" | undefined;
  onClick: () => void;
}

export const Button = ({ children, type, onClick }: IProps) => {
  return (
    <button
      className="rounded-[20px] w-[288px] h-[55px] min-[375]:w-[343px] min-[375]:h-[63px] lg:w-[352px] lg:h-[66px] bg-accent-primary font-bold text-lg lg:text-xl leading-[130%] text-text-btn animate-pulse"
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
};
