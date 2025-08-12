import { Spinner } from "@/components/atoms/Spinner";
import { Autocomplete } from "@/components/molecules/Autocomplete";
import clsx from "clsx";
import { useRef, useState } from "react";

type InputProps = {
  className?: string;
};
const Input = ({ className }: InputProps) => {
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const inputRef = useRef(null);
  return (
    <div
      className={clsx(
        "w-[350px] flex h-10 pr-2 items-center rounded border-blue-500 border",
        className,
      )}
    >
      <input
        ref={inputRef}
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Search Assets, Currencies or Crypto"
        className={clsx(
          "border-none focus:border-none focus:outline-none px-2 text-black w-full h-full",
        )}
      />
      {isLoading && <Spinner className="h-4 w-4" />}
    </div>
  );
};
const SearchBar = () => {
  return (
    <Autocomplete
      renderInput={() => <Input />}
      renderOption={() => (
        <div className="flex space-between">
          <img src="asd" alt="somelogo" />
          <span>some text</span>
        </div>
      )}
    />
  );
};

export { SearchBar };
