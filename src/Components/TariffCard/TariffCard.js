import React, { useState } from "react";
import cn from "classnames";
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import styles from "./TariffCard.module.scss";
import Button from "../Button";

const plans = [
  { id: 1, duration: "1" },
  { id: 2, duration: "3" },
  { id: 3, duration: "6" },
  { id: 4, duration: "9" },
  { id: 5, duration: "12" },
];

export default function TariffCard({ list, vip }) {
  const [selectedPlan, setSelectedPlan] = useState(plans[0]);
  return (
    <div className={cn(styles.card, vip && styles.card_vip)}>
      <h3 className={styles.card__title}>standart</h3>

      <div className={styles.list}>
        {list.map((text, indx) => (
          <div key={`traffic-list-item-${indx}`} className={styles.list__item}>
            ✔ <p className={styles.list__text}>{text}</p>
          </div>
        ))}
      </div>

      <div>
        <div className={styles.footer__wrapper}>
          <p className={styles.price}>
            <span>$234</span>
            <span className={styles.discount}>-35%</span>
          </p>

          <Listbox value={selectedPlan} onChange={setSelectedPlan}>
            <ListboxButton className={styles.menu__button}>
              {selectedPlan.duration} месецев
            </ListboxButton>
            <ListboxOptions anchor="bottom">
              {plans.map((plan) => (
                <ListboxOption
                  key={plan.id}
                  value={plan}
                  className={cn(styles.menu__item, "data-focus:bg-blue-100")}
                >
                  {plan.duration} месецев
                </ListboxOption>
              ))}
            </ListboxOptions>
          </Listbox>
        </div>
        <Button
          primary
          text="Попробовать"
          subtext="5 дней бесплатно"
          classes={styles.button}
        />
      </div>
    </div>
  );
}
