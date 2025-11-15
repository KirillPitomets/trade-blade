import React from "react";

import logoImg from "../../assets/Logo/logo.png";
import styles from "./Logo.module.scss";

import cn from "classnames";

export default function Logo({ classes }) {
  return (
    <a href="/" className={cn(styles.logo, classes)}>
      <img className={styles.logo__img} src={logoImg} alt="Logo" />
    </a>
  );
}
