import React from 'react'

import styles from "./Container.module.scss";
import cn from "classnames";

export default function Container({children, small, classes}) {
  return (
    <div className={cn(styles.container, small && styles.container_small, classes)}>
      {children}
    </div>
  )
}
