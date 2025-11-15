import React from "react";
import cn from "classnames";
import Container from "../Container";

import styles from "./Footer.module.scss";
import Navbar from "../Navbar/Navbar";
import Logo from "../Logo";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.wrapper}>
          <div className={styles.item}>
            <p className={styles.text}>Быстрая навигация</p>

            <Navbar classes={styles.navbar__footer}/>
          </div>

          <div className={cn(styles.item, styles.item_last)}>
            <Logo classes={styles.footer__logo}/>
            <p className={styles.text}>
              © 2022 TradeBlade. All rights reserved
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
