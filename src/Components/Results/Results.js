import Container from "../Container";
import SectionCut from "../SectionCut/SectionCut";
import Title from "../Titlte/Title";

import styles from "./Results.module.scss";

const contentItems = [
  {
    text: "Торговой прибыли",
    number: "2756%",
  },
  {
    text: "фьючерсных и спотовых сделок",
    number: "67",
  },
  {
    text: "прибыль подписчиков",
    number: "375000",
  },
];

export default function Results() {
  return (
    <SectionCut>
      <div className={styles.numbers}>
        <Container>
          <div className={styles.content}>

            <div className={styles.item}>
              <Title>Цифры</Title>
              <p className={styles["sub-text"]}>Сентябрь 2022</p>
            </div>

            {contentItems.map((item, index) => (
              <div key={index}>
                <p className={styles.item__title}>{item.text}</p>
                <h3 className={styles.item__number}>{item.number}</h3>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </SectionCut>
  );
}
