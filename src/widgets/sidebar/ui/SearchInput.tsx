import React, { useState } from "react";
import styles from "@/widgets/sidebar/ui/SearchInput.module.css";
import { useSearch } from "@/features/search-questions/model/useSearch";

const SearchInput = () => {
  const { inputValue, setInputValue } = useSearch();
  return (
    <div className={styles.wrapper}>
      <input
        className={styles.input}
        type="text"
        placeholder="Введите запрос…"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
      />
    </div>
  );
};

export default SearchInput;
