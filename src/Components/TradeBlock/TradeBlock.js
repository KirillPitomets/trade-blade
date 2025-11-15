import React from "react";

import styles from "./TradeBlock.module.scss";

import logo from "../../assets/Logo/transparity_logo.png";

export default function TradeBlock({
  title,
  spotTime,
  profit,
  target,
  enterDate,
}) {
  return (
    <div className={styles.block}>
      <img className={styles.logo} src={logo} alt="Logo" />
      <div className={styles.wrapper}>
        <div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.spot}>
            SPOT ·{" "}
            <span className={styles.spot__time}>{spotTime} мин. назад</span>
          </p>
        </div>

        <div>
          <p className={styles.label}>прибыль</p>
          <p className={styles["profit-value"]}>
            {profit}%<span></span>
          </p>
        </div>
      </div>
      <div className={styles.footer}>
        <p className={styles.target}>Цель {target}</p>
        <p className={styles.date}>Дата входа {enterDate}</p>
      </div>
    </div>
  );
}
