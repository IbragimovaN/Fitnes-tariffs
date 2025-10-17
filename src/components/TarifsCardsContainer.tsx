import { ITarif } from "@/types/tariffsData";
import { Card } from "./Card";

export const TarifsCardsContainer = async () => {
  const res = await fetch("http://localhost:3002/tariffs");
  if (!res.ok) {
    throw new Error("Ошибка при получении данных");
  }

  const tariffsData: ITarif[] = await res.json();

  const cardsCollocationsMd = (isBestTariffCard: boolean) => {
    const totalStyles =
      "relative grid grid-cols-[110px_1fr] min-[375px]:grid-cols-[131px_1fr] sm:grid-cols-[200px_1fr] lg:grid-rows-3 grid-rows-[40%_1fr_1fr] gap-x-7.5 bg-bg-secondary border-2 rounded-card p-[20px_30px w-full h-[118px] min-[375px]:h-[131px] md:w-full p-[25px_20px_15px_20px]";
    if (isBestTariffCard) {
      return `${totalStyles} md:col-span-3 md:p-[30px_30px_20px_10px] lg:h-[152px]  lg:p-[30px_64px_20px_64px] lg:gap-3 lg:gap-x-9 xl:h-[190px] xl:w-[748px] xl:p-[30px_80px_26px_122px] xl:gap-4 xl:gap-x-10 lg:grid-cols-[220px_1fr] md:h-[140px] md:gap-x-4`;
    } else {
      return `${totalStyles} xl:h-[335px] lg:h-[268px] md:p-[30px_8px_10px] lg:p-[36px_14px_18px] xl:p-[70px_18px_23px] md:grid-cols-[1fr] md:gap-x-0 lg:gap-6 xl:gap-7.5  md:h-[200px]`;
    }
  };

  return (
    <div className="grid grid-cols-1 justify-items-center gap-1.5 sm:gap-2 w-full m-auto md:grid-cols-3 md:col-start-2 md:col-span-2 xl:w-[748px] xl:h-[539px]">
      {tariffsData.reverse().map((tariff, index) => (
        <Card
          key={tariff.id + index}
          id={tariff.id + index}
          className={`${cardsCollocationsMd(tariff.is_best)}`}
          tariffData={tariff}
        />
      ))}
    </div>
  );
};
