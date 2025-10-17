"use client";

import { CheckMarcIcon } from "../icons";
interface IProps {
  isChecked: boolean;
  setIsChecked: (arg: boolean) => void;
}
export const InputCheckbox = ({ isChecked, setIsChecked }: IProps) => {
  return (
    <label>
      <input
        type="checkbox"
        className="hidden"
        checked={isChecked}
        onChange={(e) => setIsChecked(e.target.checked)}
      />
      <div className="border border-border-secondary w-[30px] h-[30px] md:w-8 md:h-8 flex flex-wrap place-content-center transition-colors">
        {isChecked && <CheckMarcIcon className="text-accent-primary " />}
      </div>
    </label>
  );
};
