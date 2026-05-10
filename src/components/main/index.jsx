import styles from "./main.module.css";
import Lily from "../../assets/images/blueLily.png";
import Hibiskus from "../../assets/images/hibiskus.png";
import Lavanda from "../../assets/images/lavanda.png";
import Magnolia from "../../assets/images/magnolia.png";
import Garden from "../../assets/images/grden.png";
import PotWhite from "../../assets/images/potWhite.png";
import PotBrown from "../../assets/images/potBrown.png";

export default function Main() {
  return (
    <main className={styles.container}>
      <div>
        <div className={styles.arrivalsHeader}>
          <h2>Colorful New Arrivals</h2>
          <button>view all</button>
        </div>
        <div className={styles.flowers}>
          <img src={Lily} alt="Blue Lily" />
          <img src={Magnolia} alt="Magnolia" />
          <img src={Lavanda} alt="Lavanda" />
          <img src={Hibiskus} alt="Hibiskus" />
        </div>
      </div>
      <div className={styles.plantStands}>
        <h2>Plant stands</h2>
      </div>
      <div className={styles.plantPots}>
        <img src={Garden} alt="Garden" />
        <img src={PotWhite} alt="White Pot" />
        <img src={PotBrown} alt="Brown Pot" />
        <button>more</button>
      </div>
    </main>
  );
}
