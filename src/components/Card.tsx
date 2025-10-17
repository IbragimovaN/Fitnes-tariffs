"use client";
import { usePurchaseStore } from "@/store/purchaseStore";
import { ITarif } from "@/types/tariffsData";
import { formatPrice } from "@/utills/formatPrice";
import localFont from "next/font/local";

const percentFont = localFont({
  src: "../assets/fonts/gilroy-medium.ttf",
});

interface IProprs {
  tariffData: ITarif;
  className: string;
  id: string;
}
export const Card = ({ tariffData, className, id }: IProprs) => {
  const { period, price, full_price, is_best, text, shot_text } = tariffData;
  const percentSale = 100 - Math.round((price / full_price) * 100);

  const selectedTariffId = usePurchaseStore((state) => state.selectedTariffId);
  const setSelectedTariffId = usePurchaseStore(
    (state) => state.setSelectedTariffId
  );
  const isActiveSales = usePurchaseStore((state) => state.isActiveSales);

  const handleSelect = () => {
    setSelectedTariffId(selectedTariffId === id ? null : id);
  };
  return (
    <div
      onClick={handleSelect}
      id={id}
      className={`${className} ${
        selectedTariffId === id ? "border-accent-primary" : "border-border"
      }`}
    >
      <div
        className={`${
          is_best ? "md:row-start-1" : " md:self-start"
        } font-medium text-base min-[375px]:text-lg sm:text-xl lg:text-2xl xl:text-[26px] leading-[120%] text-text-primary justify-self-start self-start md:justify-self-center lg:self-end`}
      >
        {period}
      </div>
      <div
        className={`${
          is_best ? "md:row-start-2" : ""
        } row-start-2 justify-self-start md:justify-self-center inline-flex flex-col justify-between w-auto h-auto`}
      >
        <span className="font-semibold text-2xl min-[375px]:text-3xl sm:text-4xl md:text-2xl lg:text-[36px] xl:text-[45px] leading-[100%] text-accent-primary">
          {isActiveSales ? formatPrice(price) : formatPrice(full_price)}
        </span>
        {isActiveSales && (
          <span className="font-normal text-sm min-[375px]:text-base lg:text-2xl leaduseTariffSing-[120%] text-text-secondary line-through self-end">
            {formatPrice(full_price)}
          </span>
        )}
      </div>
      <div
        className={`${
          is_best
            ? "md:row-start-1 md:row-span-3 md:col-start-2 lg:self-center"
            : "md:self-start"
        } hidden lg:block row-start-3 col-start-1 font-normal text-sm lg:text-base leading-[130%] text-text-primary self-center`}
      >
        {text}
      </div>
      <div
        className={`${
          is_best
            ? "md:row-start-1 md:row-span-3 md:col-start-2 lg:self-end"
            : "md:self-start md:col-start-1 md:row-start-3"
        } lg:hidden row-start-1 row-span-3 col-start-2 font-normal text-sm lg:text-base leading-[130%] text-text-primary self-center`}
      >
        {shot_text}
      </div>
      {isActiveSales && (
        <div
          className={`${percentFont.className} ${
            is_best
              ? "md:left-[50px]"
              : "md:left-1/2 md:transform md:-translate-x-1/2"
          } text-[13px] min-[375px]:text-base lg:text-[22px] leading-[130%] text-text-primary rounded-b-lg w-[42px] min-[375px]:w-12 sm:w-14 xl:w-[69px] h-[23px] min-[375px]:h-[27px] sm:h-[31px] xl:h-[39px] bg-bg-accent-secondary absolute top-0 right-[50px] lg:left-[60px] flex justify-center items-center`}
        >
          -{percentSale}%
        </div>
      )}
      {is_best && (
        <div className="absolute w-7 h-[17px] min-[375px]:h-[21px] min-[375px]:w-[34px] sm:w-8 lg:w-[46px] top-1.5 right-3.5 md:top-2.5 md:right-5 font-medium text-[13px] min-[375px]:text-base lg:text-[22px] leading-[130%] tracking-[0.03em] text-accent-primary uppercase">
          Хит!
        </div>
      )}
    </div>
  );
};
