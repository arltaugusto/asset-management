import clsx from "clsx";
import { JSX } from "react";

interface Props {
  className?: string;
  groupBy?: (option: any) => string;
  renderOption: (option: any) => JSX.Element;
  renderInput: () => JSX.Element;
  options?: any[];
}

const Autocomplete = ({
  options = [],
  renderInput,
  renderOption,
  className,
}: Props) => {
  return (
    <div className={clsx("relative flex flex-col")}>
      {renderInput()}
      {!!options.length && (
        <div
          className="absolute h-[100px] top-[45px] w-full bg-white "
          style={{}}
        >
          {options.map((option) => renderOption(option))}
        </div>
      )}
    </div>
  );
};

export { Autocomplete };
