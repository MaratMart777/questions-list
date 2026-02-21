import React from "react";
import { useGetQuestionByIdQuery } from "../model/api";
import { useParams } from "react-router-dom";
import styles from "@/entities/answer/ui/AnswerCard.module.css";

const AnswerCard = () => {
  const { id } = useParams();
  const { data, error, isLoading } = useGetQuestionByIdQuery(Number(id));

  if (isLoading) return <p>Загрузка...</p>;
  if (error) {
    console.error("Ошибка", error);
    return <p>Произошла ошибка при загрузке</p>;
  }
  if (!data) return <p>Не нашли данные</p>;
  return (
    <div>
      <div>
        <div className={styles.headWrap}>
          <h1 className={styles.title}>{data.title}</h1>
          <p className={styles.descr}>{data.description}</p>
        </div>
        <div className={styles.shortAnswer}>
          <h3>Краткий ответ</h3>
          <p>{data.shortAnswer}</p>
        </div>
        <div className={styles.fullAnswer}>
          <h3>Развёрнутый ответ</h3>
          <p>{data.longAnswer}</p>
        </div>
      </div>
    </div>
  );
};

export default AnswerCard;
