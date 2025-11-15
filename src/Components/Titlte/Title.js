import React from "react";
import cn from "classnames";
import styles from "./Title.module.scss";

export default function Title({ classes, theme, children }) {
  return (
    <h2
      className={cn(
        styles.title,
        theme == "dark" && styles.title_dark,
        classes
      )}
    >
      {children}
    </h2>
  );
}
