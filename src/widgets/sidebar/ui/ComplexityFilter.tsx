import { COMPLEXITY_LEVELS } from "@/shared/config/compexity";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "@/widgets/sidebar/ui/ComplexityFilter.module.css";

const ComplexityFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedRange, setSelectedRange] = useState<string | null>(
    searchParams.get("complexity"),
  );
  const handleSelect = (rangeId: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (selectedRange === rangeId) {
      newParams.delete("complexity");
      setSelectedRange(null);
    } else {
      newParams.set("complexity", rangeId);
      setSelectedRange(rangeId);
    }
    newParams.set("page", "1");
    setSearchParams(newParams);
  };
  return (
    <div className={styles.wrapper}>
      <h4 className={styles.rating}>Уровень сложности</h4>
      <div className={styles.btnWrap}>
        {COMPLEXITY_LEVELS.map((level) => (
          <button
            className={`${styles.btn} ${selectedRange === level.id ? styles.active : ""}`}
            key={level.id}
            onClick={() => {
              handleSelect(level.id);
            }}
          >
            {level.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ComplexityFilter;
