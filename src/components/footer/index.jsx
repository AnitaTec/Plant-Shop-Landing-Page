import styles from "./footer.module.css";

export default function Footer() {
  const placeDetails =
    "Gekikara Street 16, Atlanta, 1327 Block M, Mardial, Sigure, T2G 0T2";

  const mapQuery = encodeURIComponent(placeDetails);

  return (
    <footer className={styles.footer}>
      <div className={styles.mapWrapper}>
        <iframe
          className={styles.map}
          title="location map"
          loading="lazy"
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
        />

        {/* FULL CARD OVER MAP */}
        <div className={styles.placeCard}>
          <h3 className={styles.title}>Visit us</h3>
          <p className={styles.text}>{placeDetails}</p>
          <p className={styles.text}>Open: 11:00–17:30 daily</p>
        </div>
      </div>
    </footer>
  );
}
