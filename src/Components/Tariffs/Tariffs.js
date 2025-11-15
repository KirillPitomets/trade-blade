import React, { useState } from "react";
import cn from "classnames";
import Container from "../Container";
import Title from "../Titlte/Title";
import Button from "../Button";
import TariffCard from "../TariffCard/TariffCard";

import styles from "../Tariffs/Tariffs.module.scss";

const standartPlan = [
  "ручной трейдинг",
  "Автоматическое или полуавтоматическое копирование сделок",
  "Личный кабинет со статистикой",
  "Среднесрочные сделки с уровнями набора портфеля",
];

const vipPlan = [
  "ручной трейдинг",
  "Автоматическое или полуавтоматическое копирование сделок",
  "Личный кабинет со статистикой",
  "Среднесрочные сделки с уровнями набора портфеля",
  "Краткосрочные, среднесрочные и инвест сделки",
  "Доступ в Vip чат с командой",
  "Наш авторский курс по трейдингу",
];

export default function Tariffs() {
  const [isSpot, setIsSpot] = useState(true);

  const handleIsSpot = (isSpot) => {
    setIsSpot(isSpot);
  };

  return (
    <section className={styles.section}>
      <Container small>
        <Title theme="dark" classes={styles.title}>
          тарифы
        </Title>

        <div className={styles.buttons}>
          <Button
            text="Спот"
            onClick={() => handleIsSpot(true)}
            primary={isSpot}
            classes={cn(styles.button, !isSpot && styles["non-active"])}
            textClasses={styles.button__text}
          />
          <Button
            text="фьючерс"
            onClick={() => handleIsSpot(false)}
            primary={isSpot == false}
            classes={cn(styles.button, isSpot && styles["non-active"])}
            textClasses={styles.button__text}
          />
        </div>

        <div className={styles.cards}>
          <TariffCard list={standartPlan} />
          <TariffCard list={vipPlan} vip />
        </div>
      </Container>
    </section>
  );
}
