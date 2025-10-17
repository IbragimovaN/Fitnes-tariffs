import { TarifsCardsContainer } from "@/components/TarifsCardsContainer";
import Image from "next/image";
import manImage from "../assets/images/man.png";

export default function Home() {
  return (
    <>
      {" "}
      <h2 className="font-bold text-[22px] min-[375px]:text-2xl md:text-3xl xl:text-[40px] leading-[110%] tracking-[0.01em] text-white text-start sm:text-center lg-text-start ">
        Выбери подходящий для себя
        <span className="text-accent-primary"> тариф</span>
      </h2>
      <div className="md:grid md:grid-cols-3 mt-6">
        <div className="w-full flex justify-center">
          <Image
            src={manImage}
            alt="Man"
            className="w-[99.28] h-[200] min-[375px]:w-[124px] min-[375px]:h-[250px] sm:w-[148.8px] sm:h-[300px] xl:w-[380.73px] xl:h-[767px]"
            priority
          />
        </div>
        <TarifsCardsContainer />
      </div>
    </>
  );
}
