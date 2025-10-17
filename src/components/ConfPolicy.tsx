"use client";

import { InputCheckbox } from "./UI";
import { usePurchaseStore } from "@/store/purchaseStore";

export const ConfPolicy = () => {
  const isCheckedAgreement = usePurchaseStore(
    (state) => state.isCheckedAgreement
  );
  const isWarningAgreement = usePurchaseStore(
    (state) => state.isWarningAgreement
  );
  const setIsCheckedAgreement = usePurchaseStore(
    (state) => state.setIsCheckedAgreement
  );
  const setIsWarningAgreement = usePurchaseStore(
    (state) => state.setIsWarningAgreement
  );

  const handleCheckboxChange = (checked: boolean) => {
    setIsCheckedAgreement(checked);

    if (isWarningAgreement) {
      setIsWarningAgreement(false);
    }
  };

  return (
    <div className="mb-4 mt-[30px] flex justify-between gap-2 md:w-[500px] lg:w-[600px]">
      <InputCheckbox
        isChecked={isCheckedAgreement}
        setIsChecked={handleCheckboxChange}
      ></InputCheckbox>
      <span
        className={`font-normal text-xs lg:text-base leading-[110%] ${
          isWarningAgreement ? "text-accent-warning" : "text-[#cdcdcd]"
        } `}
      >
        Я согласен с{" "}
        <a className="underline cursor-pointer">
          офертой рекуррентных платежей
        </a>{" "}
        и{" "}
        <a className="underline cursor-pointer">Политикой конфиденциальности</a>
      </span>
    </div>
  );
};
