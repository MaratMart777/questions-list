import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export const useSearch = (delay: number = 500) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialValue = searchParams.get("search") || "";
  const [inputValue, setInputValue] = useState(initialValue);
  const [debouncedValue, setDebauncedValue] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebauncedValue(inputValue);
    }, delay);
    return () => clearTimeout(timer);
  }, [inputValue, delay]);

  useEffect(() => {
    if (debouncedValue) {
      searchParams.set("search", debouncedValue);
    } else {
      searchParams.delete("search");
    }
    searchParams.set("page", "1");
    setSearchParams(searchParams);
  }, [debouncedValue]);

  return {
    inputValue,
    setInputValue,
    debouncedValue,
  };
};
