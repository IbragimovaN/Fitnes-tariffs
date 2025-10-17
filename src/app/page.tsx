import { TarifsCardsContainer } from "@/components/TarifsCardsContainer";
import Image from "next/image";
import manImage from "../assets/images/man.png";
import { ExclamationMarkIcon } from "@/components/icons";
import { PurchaseSection } from "@/components/PurchaseSection";

export default function Home() {
  return (
    <>
      {" "}
      <h2 className="font-bold text-[22px] min-[375px]:text-2xl md:text-3xl xl:text-[40px] leading-[110%] tracking-[0.01em] text-white text-start sm:text-center lg-text-start ">
        Выбери подходящий для себя
        <span className="text-accent-primary"> тариф</span>
      </h2>
      <div className="md:grid lg:grid-cols-3 xl:grid-cols-[1fr_374px_374px] mt-6">
        <div className="w-full flex justify-center self-center lg:justify-start lg:row-span-3">
          <Image
            src={manImage}
            alt="Man"
            className="w-[99.28] h-[200] min-[375px]:w-[124px] min-[375px]:h-[250px] sm:w-[148.8px] sm:h-[300px] lg:w-[365px] lg:h-[680px] xl:w-[380.73px] xl:h-[767px]"
            priority
          />
        </div>
        <TarifsCardsContainer />
        <div className="rounded-[14px] min-[375px]:rounded-[20px] mt-[10px] min-[375px]:mt-3 md:mt-4 lg:mt-5 p-[14px_30px_14px_12px] min-[375px]:p-[14px_36px_14px_12px] w-full xl:h-[78px] bg-bg-secondary font-normal text-xs md:text-base leading-[130%] text-text-primary flex gap-2 items-start lg:col-start-2 col-span-2 xl:w-[499px] md:col-span-3">
          <span className="w-[22.15px] h-6 flex justify-center items-center">
            {" "}
            <ExclamationMarkIcon currentColor="var(--color-accent-primary)" />
          </span>
          <span>
            Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
            результат, чем за 1 месяц
          </span>
        </div>
        <PurchaseSection />
      </div>
    </>
  );
}
