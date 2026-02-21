import { RATING_FILTER } from "@/shared/config/rating";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "@/widgets/sidebar/ui/RatingFilter.module.css";

const RatingFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedRating, setSelectedRating] = useState<string | null>(
    searchParams.get("rate"),
  );
  const handleRate = (rateId: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (selectedRating === rateId) {
      newParams.delete("rate");
      setSelectedRating(null);
    } else {
      newParams.set("rate", rateId);
      setSelectedRating(rateId);
    }
    newParams.set("page", "1");
    setSearchParams(newParams);
  };
  return (
    <div className={styles.wrapper}>
      <h4 className={styles.rating}>Рейтинг</h4>
      <div className={styles.btnWrap}>
        {RATING_FILTER.map((rate) => (
          <button
            className={`${styles.btn} ${selectedRating === rate.id ? styles.active : ""}`}
            key={rate.id}
            onClick={() => {
              handleRate(rate.id);
            }}
          >
            {rate.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RatingFilter;
