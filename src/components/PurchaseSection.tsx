"use client";

import { usePurchaseStore } from "@/store/purchaseStore";
import { ConfPolicy } from "./ConfPolicy";
import { Button } from "./UI";

export const PurchaseSection = () => {
  const isCheckedAgreement = usePurchaseStore(
    (state) => state.isCheckedAgreement
  );
  const setIsWarningAgreement = usePurchaseStore(
    (state) => state.setIsWarningAgreement
  );

  const handleClick = () => {
    if (!isCheckedAgreement) {
      setIsWarningAgreement(true);
      return;
    }
    console.log("send...");
  };
  return (
    <section className="md:col-span-3 md:justify-self-center lg:justify-self-start lg:col-span-2 md:flex md:flex-col md:items-center lg:block">
      <ConfPolicy />
      <Button type="submit" onClick={handleClick}>
        Купить
      </Button>
      <p className="font-normal text-[10px]  md:w-[500px] lg:w-full md:text-[14px] leading-[120%] text-text-secondary mt-[14px]">
        Нажимая кнопку «Купить», Пользователь соглашается на разовое списание
        денежных средств для получения пожизненного доступа к приложению.
        Пользователь соглашается, что данные кредитной/дебетовой карты будут
        сохранены для осуществления покупок дополнительных услуг сервиса в
        случае желания пользователя.
      </p>
    </section>
  );
};
