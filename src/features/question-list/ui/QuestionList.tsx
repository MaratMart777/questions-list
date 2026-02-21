import { useGetPublicQuestionsQuery } from "@/entities/question/model/api";
import type Question from "@/entities/question/model/types";
import QuestionCard from "@/entities/question/ui/QuestionCard";
import styles from "@/features/question-list/ui/QuestionList.module.css";
import Pagination from "./Pagination";
import { useSearchParams } from "react-router-dom";
import { COMPLEXITY_LEVELS } from "@/shared/config/compexity";

const QuestionList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") || "";
  const complexityRange = searchParams.get("complexity");
  const rateFilter = searchParams.get("rate");
  const currentPage = Number(searchParams.get("page")) || 1;

  const getComplexityValues = () => {
    if (!complexityRange) return undefined;
    const range = COMPLEXITY_LEVELS.find((l) => l.id === complexityRange);
    return range?.range.join(",");
  };

  const limit = 10;
  const { data, error, isLoading, isFetching } = useGetPublicQuestionsQuery({
    page: currentPage,
    limit: 10,
    title: searchTerm,
    complexity: getComplexityValues(),
    rate: rateFilter ? Number(rateFilter) : undefined,
  });
  console.log(data);

  if (isLoading && isFetching) return <p>Загрузка...</p>;
  if (error) {
    console.error("Ошибка", error);
    return <p>Произошла ошибка при загрузке</p>;
  }
  if (!data) return <p>Не нашли данные</p>;

  if (!data?.data.length) {
    return (
      <div className={styles.empty}>
        {searchTerm ? (
          <>
            <p className={styles.emptyTitle}>😕 Ничего не найдено</p>
            <p className={styles.emptyText}>
              По запросу «{searchTerm}» ничего не найдено
            </p>
            <button
              className={styles.resetButton}
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                params.delete("search");
                params.set("page", "1");
                setSearchParams(params);
              }}
            >
              Сбросить поиск
            </button>
          </>
        ) : (
          <p className={styles.emptyText}>Вопросы пока отсутствуют</p>
        )}
      </div>
    );
  }

  const totalPages = Math.ceil(data.total / limit);
  const handlePageChange = (newPage: number) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("page", newPage.toString());
    setSearchParams(newSearchParams);
    window.scrollTo({ top: 84, behavior: "smooth" });
  };

  return (
    <div className={styles.questionList}>
      {data.data.map((question: Question) => (
        <QuestionCard key={question.id} question={question} />
      ))}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default QuestionList;
