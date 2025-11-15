import React from "react";

import cn from "classnames";

import styles from "./Input.module.scss";
import Button from "../Button/Button";

export default function Input({
  id,
  type,
  placeholder,
  buttonText,
  theme = "dark",
  ...props
}) {
  return (
    <label className={cn(styles.label, theme == "light" && styles.label_light)}>
      <input
        id={id}
        className={styles.label__field}
        type={type}
        placeholder={placeholder}
        {...props}
      />
      <Button primary text={buttonText} />
    </label>
  );
}
