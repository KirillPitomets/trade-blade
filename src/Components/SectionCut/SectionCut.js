import React from 'react'

import styles from './SectionCut.module.scss'

export default function SectionCut({children, ...props}) {
  return (
    <section className={styles.cut} {...props}>
      {children}
    </section>
  )
}
