
import styles from "@/components/sections/HeroProductComposition.module.css";

type ProductColorPaletteProps = {
  colors: string[];
  title: string;
};

const ROLES = [
  { name: "Base", percentage: 60 },
  { name: "Support", percentage: 30 },
  { name: "Accent", percentage: 10 },
];

export default function ProductColorPalette({
  colors,
  title,
}: ProductColorPaletteProps) {
  return (
    <div className={styles.palette} aria-hidden="true">
      <span className={styles.paletteTitle}>
        {title} · COLOUR HARMONY 60 / 30 / 10
      </span>

      <div className={styles.paletteBar}>
        {ROLES.map((role, index) => (
          <i
            key={role.name}
            style={{
              flexGrow: role.percentage,
              backgroundColor: colors[index] ?? "#a39791",
            }}
          />
        ))}
      </div>

      <ul className={styles.paletteList}>
        {ROLES.map((role, index) => (
          <li key={role.name}>
            <b
              style={{
                backgroundColor: colors[index] ?? "#a39791",
              }}
            />
            {role.name}
            <span>{role.percentage}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
