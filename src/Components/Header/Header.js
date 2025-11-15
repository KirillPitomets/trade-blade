import React, { useState } from "react";
import Container from "../Container/Container";
import Logo from "../Logo";
import styles from "./Header.module.scss";
import Navbar from "../Navbar/Navbar";
import SignInSignUp from "../SignInSignUp";

import cn from "classnames";

export default function Header() {
  const [isOpenBurgerMenu, setIsOpenBurgerMenu] = useState(false);

  const handleBurgerMenu = () => {
    setIsOpenBurgerMenu((prev) => !prev);
    console.log("helo");
  };

  return (
    <header className={cn(styles.header, isOpenBurgerMenu && styles.header_active)}>
      <Container>
        <div className={styles.burger}>

          <Logo classes={styles.burger__logo_active} />

          <button className={styles.burger__button} onClick={handleBurgerMenu}>
            <span classname={styles.line}></span>
          </button>

          <div className={cn(styles.burger__wrapper, isOpenBurgerMenu && styles.burger__wrapper_active)}>
            <Logo classes={styles.burger__logo} />

            <Navbar classes={styles.navbar}/>
            <SignInSignUp />
          </div>
        </div>
      </Container>
    </header>
  );
}
