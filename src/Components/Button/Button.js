import React from "react";
import styles from "./Button.module.scss";

import cn from "classnames";

export default function Button({
  text,
  primary,
  classes,
  textClasses,
  subtext,
  ...props
}) {
  return (
    <button
      className={cn(
        styles.button,
        { [styles.button_primary]: primary },
        classes
      )}
      {...props}
    >
      <span className={cn(styles.button__text, textClasses)}>{text}</span>
      {subtext && <span className={styles.subtext}>{subtext}</span>}
    </button>
  );
}
