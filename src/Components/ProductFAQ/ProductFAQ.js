import React from "react";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import styles from "./ProductFAQ.module.scss";
import Container from "../Container";
import Title from "../Titlte/Title";

const faq = [
  {
    title: "Что такое TradeBlade",
    text: "Мы опытная команда, для которой трейдинг – профессия. TradeBlade является авторизованным официальным брокером биржи Binance. Он представляет пользователям множество преимуществ, таких как более високая скорость синхронизации API и возможность создать учетную запись Binance через платформу TradeBlade всего в 1 клик.",
  },
  {
    title: "Что TradeBlade предлагает инвесторам",
    text: "Мы опытная команда, для которой трейдинг – профессия. TradeBlade является авторизованным официальным брокером биржи Binance. Он представляет пользователям множество преимуществ, таких как более високая скорость синхронизации API и возможность создать учетную запись Binance через платформу TradeBlade всего в 1 клик.",
  },
  {
    title: "Должен ли я перевести свои средства на TradeBlade",
    text: "Мы опытная команда, для которой трейдинг – профессия. TradeBlade является авторизованным официальным брокером биржи Binance. Он представляет пользователям множество преимуществ, таких как более високая скорость синхронизации API и возможность создать учетную запись Binance через платформу TradeBlade всего в 1 клик.",
  },
];

export default function Faq() {
  return (
    <section className={styles.section}>
      <Container small>
        <Title>часто задаваемые вопросы</Title>

        <div className={styles.content}>
          {faq.map(({ title, text }, indx) => (
            <Disclosure >
              <DisclosureButton className={styles.button} >
                {title}
              </DisclosureButton>
              <DisclosurePanel className={styles.panel}>
                {text}
              </DisclosurePanel>
            </Disclosure>
          ))}
        </div>
      </Container>
    </section>
  );
}
