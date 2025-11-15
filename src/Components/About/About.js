import React from "react";

import Container from "../Container";
import SectionCut from "../SectionCut";
import Input from "../Input";
import styles from "./About.module.scss";
import Title from "../Titlte/Title";

export default function About() {
  return (
    <SectionCut>
      <Container>
        <div className={styles.about}>
          <div className={styles.content}>
            <Title classes={styles.title}>О компании</Title>
            <p className={styles.paragraph}>
              Мы опытная команда, для которой трейдинг – профессия. TradeBlade
              является авторизованным официальным брокером биржи Binance.
            </p>
            <p className={styles.paragraph}>
              Он представляет пользователям множество преимуществ, таких как
              более високая скорость синхронизации API и возможность создать
              учетную запись Binance через платформу TradeBlade всего в 1 клик.
            </p>
          </div>

          <div className={styles.form}>
            <h3 className={styles.form__title}>
              Попробуйте сейчас и получите 5 дней бесплатного пользования
            </h3>
            <Input
              id="email"
              type="email"
              buttonText="попробовать"
              placeholder="Ваш e–mail"
              theme="light"
            />
          </div>
        </div>
      </Container>
    </SectionCut>
  );
}
