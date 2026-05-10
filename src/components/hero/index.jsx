import Flowers from "../../assets/images/imageP.png";
import Blum from "../../assets/images/imageR.png";
import BigFlower from "../../assets/images/imageB.png";
import styles from "./hero.module.css";
import ForwardWhite from "../../assets/icons/forwardWhite.svg";
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div>
          <h1>Happiness blooms from within</h1>
          <p>
            Our environment, the world in which we live and work, is a mirror of
            our attitudes and expectations.
          </p>
          <div className={styles.buttonsContainer}>
            <button className={styles.shopButton}>Shop Now</button>
            <button className={styles.exploreButton}>
              Explore plants <img src={ForwardWhite} alt="Forward" />
            </button>
          </div>
        </div>

        <div className={styles.images}>
          <div className={styles.Smalflowers}>
            <div className={styles.imageWrapper}>
              <span className={styles.label}>New</span>
              <img src={Flowers} alt="Flowers" />
            </div>

            <div className={styles.imageWrapper}>
              <span className={styles.label}>Popular</span>
              <img src={Blum} alt="Blum" />
            </div>
          </div>

          <div className={styles.bigFlower}>
            <span className={styles.label}>Featured</span>
            <span className={styles.description}>
              <h1>Anthurium Flower</h1>
              <p>
                The flower of human being. It has meaningful of fact that the
                plant always grow whatever season and weather...
              </p>
              <button className={styles.shoButton}>READ MORE</button>
            </span>

            <img src={BigFlower} alt="Big Flower" />
          </div>
        </div>
      </div>
    </section>
  );
}
