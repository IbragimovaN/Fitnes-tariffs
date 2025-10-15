import { StarIcon } from "../icons";

interface TimerProps {
  minutes: number;
  seconds: number;
  className?: string;
  isWarning?: boolean;
}

export const Timer = ({
  minutes,
  seconds,
  className = "",
  isWarning = false,
}: TimerProps) => {
  const textColor = isWarning
    ? "text-accent-warning animate-pulse"
    : "text-text-accent";

  return (
    <div className={`flex items-center gap-1 ${textColor} ${className}`}>
      <StarIcon />
      <div className="font-bold leading-[110%] uppercase text-[28px] min-[375px]:text-[32px] sm:text-3xl lg:text-4xl xl:text-[40px] w-[82px]  min-[375px]:w-[92px] sm:w-[102px] lg:w-[113px] flex justify-between">
        <span className="w-[36px]  min-[375px]:w-[41px] sm:w-[46px] lg:w-[51.5px] flex justify-center">
          {minutes.toString().padStart(2, "0")}
        </span>
        <span className="w-2.5 flex justify-center">:</span>
        <span className="w-[36px]  min-[375px]:w-[41px] sm:w-[46px] lg:w-[51.5px] flex justify-center">
          {seconds.toString().padStart(2, "0")}
        </span>
      </div>
      <StarIcon />
    </div>
  );
};
