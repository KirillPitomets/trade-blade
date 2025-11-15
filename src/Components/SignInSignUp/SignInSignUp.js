import React from "react";
import Button from "../Button/Button";

import styles from "./SignInSignUp.module.scss";

export default function SignInSignUp() {
  return (
    <div className={styles.wrap}>
      <Button text="Вход" />
      <Button text="Регистрация" primary />
    </div>
  );
}
