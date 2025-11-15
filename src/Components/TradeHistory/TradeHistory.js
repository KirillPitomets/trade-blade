import React from "react";

import Container from "../Container";

import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";

import styles from "./TradeHistory.module.scss";
import TradeBlock from "../TradeBlock/TradeBlock";
import Title from "../Titlte/Title";

const tradeBlocks = [
  {
    title: "near/usdt",
    spotTime: "1",
    profit: "58.6206",
    target: "4",
    enterDate: "06.10.2022",
  },
  {
    title: "BTC/USDT",
    spotTime: "1",
    profit: "6.02",
    target: "3",
    enterDate: "06.10.2022",
  },
  {
    title: "etc/usdt",
    spotTime: "1",
    profit: "16.3",
    target: "4",
    enterDate: "06.10.2022",
  },
  {
    title: "near/usd",
    spotTime: "1",
    profit: "0.963",
    target: "4",
    enterDate: "06.10.2022",
  },
  {
    title: "near/usdt",
    spotTime: "1",
    profit: "58.6206",
    target: "4",
    enterDate: "06.10.2022",
  },
  {
    title: "BTC/USDT",
    spotTime: "1",
    profit: "6.02",
    target: "3",
    enterDate: "06.10.2022",
  },
  {
    title: "etc/usdt",
    spotTime: "1",
    profit: "16.3",
    target: "4",
    enterDate: "06.10.2022",
  },
  {
    title: "near/usd",
    spotTime: "1",
    profit: "0.963",
    target: "4",
    enterDate: "06.10.2022",
  },
];

export default function TradeHistory() {
  return (
    <section className={styles.wrapper}>
      <Container>
        <div className={styles.title}>
          <Title theme="dark">Прошедшие сделки</Title>
          <p className={styles.title__sub}>Онлайн</p>
        </div>

        <Swiper
          modules={[Scrollbar]}
          scrollbar={{
            hide: false,
            el: `.${styles.scrollbar}`,
            draggable: true,
          }}
          spaceBetween={20}
          slidesPerView={4.3}
          breakpoints={{
            1120: {
              slidesPerView: 4.3,
            },
            830: {
              slidesPerView: 3.3,
            },
            550: {
              slidesPerView: 2.3,
            },
            0: {
              slidesPerView: 1.3,
            },
          }}
          wrapperClass={styles.swiper}
        >
          {tradeBlocks.map(
            ({ title, spotTime, profit, target, enterDate }, index) => (
              <SwiperSlide key={index}>
                <TradeBlock
                  title={title}
                  spotTime={spotTime}
                  profit={profit}
                  target={target}
                  enterDate={enterDate}
                />
              </SwiperSlide>
            )
          )}
          {/* Custom scroll bar */}
          <div className={styles.scrollbar}></div>
        </Swiper>
      </Container>
    </section>
  );
}
