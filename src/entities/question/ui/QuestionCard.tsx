import type Question from "../model/types";
import ArrowImg from "../../../../public/images/Arrow.svg";
import styles from "@/entities/question/ui/QuestionCard.module.css";
import { useState } from "react";
import ViewFullAnswer from "@/features/viewFullAnswer/ui/ViewFullAnswer";

interface Props {
  question: Question;
}

const QuestionCard = ({ question }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div>
      <div className={styles.wrapper}>
        <div className={styles.header} onClick={handleToggle}>
          <h2 className={styles.title}>{question.title}</h2>
          <img
            className={`${styles.arrow} ${isOpen ? styles.arrowOpen : styles.arrowClosed}`}
            src={ArrowImg}
            alt="arrow"
          />
        </div>
        <div
          className={`${styles.answer} ${isOpen ? styles.opened : styles.closed}`}
        >
          <div className={styles.extraInf}>
            <p className={styles.rate}>
              Рейтинг:<span>{question.rate}</span>
            </p>
            <p className={styles.complexity}>
              Cложность:<span>{question.complexity}</span>
            </p>
          </div>

          <p>{question.shortAnswer}</p>
          <ViewFullAnswer question={question} />
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
