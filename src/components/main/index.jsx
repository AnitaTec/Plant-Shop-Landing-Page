"use client";
import { useState } from "react";
import styles from "./main.module.css";
import Lily from "../../assets/images/blueLily.png";
import Hibiskus from "../../assets/images/hibiskus.png";
import Lavanda from "../../assets/images/lavanda.png";
import Magnolia from "../../assets/images/magnolia.png";
import Garden from "../../assets/images/grden.png";
import PotWhite from "../../assets/images/potWhite.png";
import PotBrown from "../../assets/images/potBrown.png";
import Flower1 from "../../assets/images/flower1.jpg";
import Flower2 from "../../assets/images/flower2.jpg";
import Flower3 from "../../assets/images/flower3.jpg";
import Flower4 from "../../assets/images/flower4.jpg";
import ForwardGrean from "../../assets/icons/forwardGrean.svg";

export default function Main() {
  const [showAll, setShowAll] = useState(false);

  const flowers = [
    { id: 1, image: Lily, alt: "Blue Lily" },
    { id: 2, image: Magnolia, alt: "Magnolia" },
    { id: 3, image: Lavanda, alt: "Lavanda" },
    { id: 4, image: Hibiskus, alt: "Hibiskus" },
    { id: 5, image: Flower1, alt: "" },
    { id: 6, image: Flower2, alt: "" },
    { id: 7, image: Flower3, alt: "" },
    { id: 8, image: Flower4, alt: "" },
  ];

  const visibleFlowers = showAll ? flowers : flowers.slice(0, 4);

  return (
    <main className={styles.container}>
      <div>
        <div className={styles.arrivalsHeader}>
          <h2>Colorful New Arrivals</h2>

          <button onClick={() => setShowAll(!showAll)}>
            {showAll ? "show less" : "view more"}
          </button>
        </div>

        <div className={styles.flowers}>
          {visibleFlowers.map((flower) => (
            <img
              key={flower.id}
              src={flower.image}
              alt={flower.alt}
              className={styles.flowerImage}
            />
          ))}
        </div>
      </div>

      <div className={styles.plantStands}>
        <h2>Plant stands</h2>
      </div>

      <div className={styles.plantPots}>
        <img src={PotWhite} alt="White Pot" />
        <img src={PotBrown} alt="Brown Pot" />
        <img src={Garden} alt="Garden" />

        <button>
          more <img src={ForwardGrean} alt="Forward" />
        </button>
      </div>
    </main>
  );
}
