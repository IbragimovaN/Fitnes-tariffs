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
      "relative grid grid-cols-[125px_1fr] grid-rows-3 gap-x-7.5 bg-bg-secondary border-2 rounded-card p-[20px_30px] md:p-[70px_21px_26px] w-full h-[118]";
    if (isBestTariffCard) {
      return `${totalStyles}`;
    } else {
      return `${totalStyles}`;
    }
  };

  return (
    <div className="grid grid-cols-1 gap-1.5 md:grid-cols-3 md:gap-y-5.5 md:gap-x-3.5 w-auto">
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
