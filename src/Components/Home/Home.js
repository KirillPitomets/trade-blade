import styles from "./Home.module.scss";
import Container from "../Container";

import courseImg from "../../assets/Home/course.png";
import Input from "../Input/Input";

export default function Home() {
  return (
    <section className={styles.home}>
      <Container>
        <div className={styles.wrapper}>
          <div className={styles.wrapper__item}>
            <h1 className={styles.title}>
              моментально Копируй сделки профи трейдеров
            </h1>
            <p className={styles.info}>
              Начни копировать сделки с успешной командой профессиональных
              трейдеров в автоматическом режиме.
            </p>
            <Input
              id="email"
              type="email"
              placeholder="Ваш e–mail"
              buttonText="начать"
            />
            <p className={styles["sub-text"]}>5 дней бесплатного пользования</p>
          </div>
          <div className={styles.wrapper__item}>
            <img src={courseImg} alt="course" />
          </div>
        </div>
      </Container>
    </section>
  );
}
