import React from "react";

import styles from "./Navbar.module.scss";

import cn from 'classnames'

const navbarLinks = [
  { name: "Цифры", path: "/" },
  { name: "сделки онлайн", path: "/" },
  { name: "о компании", path: "/" },
  { name: "как начать", path: "/" },
  { name: "как тарифы", path: "/" },
  { name: "отзывы", path: "/" },
  { name: "faq", path: "/" },
];

export default function Navbar({classes}) {
  return (
    <div  className={cn(styles.navbar, classes)}>
      {navbarLinks.map((link) => (
        <a key={link.name} href={link.path} className={styles.navbar__link}>
          {link.name}
        </a>
      ))}
    </div>
  );
}
