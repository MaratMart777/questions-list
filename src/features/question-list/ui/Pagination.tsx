import React from "react";
import ArrowBack from "@/shared/assets/images/PaginationBack.svg";
import ArrowForward from "@/shared/assets/images/PaginationForward.svg";
import styles from "@/features/question-list/ui/Pagination.module.css";
import { getPages } from "../model/getPages";

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: Props) => {
  const pages = getPages(currentPage, totalPages);
  return (
    <div className={styles.wrapper}>
      <button
        className={styles.btn}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <img src={ArrowBack} alt="arrow back" />
      </button>

      <div className={styles.pages}>
        {pages.map((page, index) => (
          <button
            key={index}
            className={`${styles.pageButton} ${
              page === currentPage ? styles.active : ""
            } ${page === "..." ? styles.dots : ""}`}
            onClick={() => typeof page === "number" && onPageChange(page)}
            disabled={page === "..."}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        className={styles.btn}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <img src={ArrowForward} alt="arrow back" />
      </button>
    </div>
  );
};

export default Pagination;
