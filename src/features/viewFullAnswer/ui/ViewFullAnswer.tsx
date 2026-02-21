import styles from "@/features/viewFullAnswer/ui/ViewFullAnswer.module.css";
import { Link } from "react-router-dom";
import type Question from "@/entities/question/model/types";

interface Props {
  question: Question;
}

const ViewFullAnswer = ({ question }: Props) => {
  return (
    <div className={styles.questionLink}>
      <Link to={`/questions/${question.id}`}>Подробный ответ</Link>
    </div>
  );
};

export default ViewFullAnswer;
