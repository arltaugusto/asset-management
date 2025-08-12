import { useEffect, useState } from "react";

const useDebounce = (inputValue: string, timeout: number) => {
  const [debounceValue, setDebounceValue] = useState(inputValue);
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebounceValue(inputValue);
    }, timeout);

    return () => clearTimeout(timeoutId);
  }, [timeout, inputValue]);

  return debounceValue;
};

export { useDebounce };
