import AnswerCard from "@/entities/answer/ui/AnswerCard";
import GoBack from "@/features/go-back/ui/GoBack";
import SideBarQuestion from "@/widgets/sidebar-question/ui/SideBarQuestion";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "@/pages/question-detail/ui/QuestionDetailPage.module.css";

const QuestionDetailPage = () => {
  return (
    <div className="container">
      <GoBack />
      <div className={styles.wrapper}>
        <AnswerCard />
        <SideBarQuestion />
      </div>
    </div>
  );
};

export default QuestionDetailPage;
