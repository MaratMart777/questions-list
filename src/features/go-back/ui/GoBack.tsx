import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "@/features/go-back/ui/GoBack.module.css";

const GoBack = () => {
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1);
  };
  return (
    <div className="container">
      <button className={styles.backBtn} onClick={handleBack}>
        Назад
      </button>
    </div>
  );
};

export default GoBack;
