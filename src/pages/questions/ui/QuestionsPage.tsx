import QuestionList from "@/features/question-list/ui/QuestionList";
import SideBar from "@/widgets/sidebar/ui/SideBar";

import styles from "./QuestionPage.module.css";

const QuestionsPage = () => {
  return (
    <div className="container">
      <div className={styles.pageWrap}>
        <div className={styles.listWrap}>
          <h1 className={styles.headline}>Вопросы React, JavaScript</h1>
          <QuestionList />
        </div>

        <aside className={styles.sideBarWrapper}>
          <SideBar />
        </aside>
      </div>
    </div>
  );
};

export default QuestionsPage;
