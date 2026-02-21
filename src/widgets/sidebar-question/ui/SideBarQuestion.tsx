import styles from "@/widgets/sidebar-question/ui/SideBarQuestion.module.css";
import { useGetQuestionByIdQuery } from "@/entities/answer/model/api";
import { useParams } from "react-router-dom";

const SideBarQuestion = () => {
  const { id } = useParams();
  const { data, error, isLoading } = useGetQuestionByIdQuery(Number(id));
  console.log(data);
  if (isLoading) return <p>Загрузка...</p>;
  if (error) {
    console.error("Ошибка:", error);
    return <p>Произошла ошибка при загрузке</p>;
  }
  if (!data) return <p>Данные не найдены</p>;
  return (
    <div className={styles.wrapper}>
      <div>
        <p className={styles.headline}>Уровень:</p>
        <div className={styles.wrapperLevel}>
          <div className={styles.levelCard}>
            Cложность: <span>{data.complexity}</span>
          </div>
          <div className={styles.levelCard}>
            Рейтинг: <span>{data.rate}</span>{" "}
          </div>
        </div>
      </div>
      <div className={styles.wrapperKeyWords}>
        <p className={styles.headline}>Ключевые слова:</p>
        <div className={styles.keywords}>
          {data.keywords.map((keyword: string) => `#${keyword}`).join(" ")}
        </div>
      </div>
      <div>
        <p className={styles.headline}>
          Автор:{" "}
          <span className={styles.author}>{data.createdBy?.username}</span>{" "}
        </p>
      </div>
    </div>
  );
};

export default SideBarQuestion;
