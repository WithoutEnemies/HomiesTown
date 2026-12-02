import type { HouseProps } from "@/types/house";
import styles from "./galaxy-house.module.css";

export function GalaxyHouse({ house, plot }: HouseProps) {
  return (
    <section className={styles.galaxy}>
      <div className={styles.stars} aria-hidden="true" />
      <div className={styles.shootingStar} aria-hidden="true" />

      <div className={styles.content}>
        <p className="text-sm tracking-widest text-purple-300">
          SUA JORNADA COMEÇA AQUI
        </p>

        <h1 className="text-5xl font-bold text-amber-300">
          {house.name}
        </h1>

        <p className="max-w-lg text-purple-200">
          {house.description}
        </p>

        <p className="text-sm text-gray-400">
          {house.owner} · {plot.street}, {plot.number}
        </p>
      </div>
    </section>
  );
}
