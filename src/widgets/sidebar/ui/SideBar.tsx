import SearchInput from "@/widgets/sidebar/ui/SearchInput";
import React from "react";
import styles from "@/widgets/sidebar/ui/SideBar.module.css";
import ComplexityFilter from "./ComplexityFilter";
import RatingFilter from "./RatingFilter";

const SideBar = () => {
  return (
    <div>
      <div className={styles.wrapper}>
        <SearchInput />
        <ComplexityFilter />
        <RatingFilter />
      </div>
    </div>
  );
};

export default SideBar;
