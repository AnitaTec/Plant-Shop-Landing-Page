import styles from "./header.module.css";

import Cart from "../../assets/icons/cart.svg";
import User from "../../assets/icons/user.svg";
import Search from "../../assets/icons/search.svg";
import Logo from "../../assets/icons/logo.svg";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <nav>
          <ul className={styles.nav}>
            <li>Shop</li>
            <li>Products</li>
            <li>Fertilizer</li>
            <li>Guide</li>
          </ul>
        </nav>

        <div>
          <img src={Logo} alt="Logo" className={styles.logo} />
        </div>

        <div className={styles.optionsContainer}>
          <img src={Search} alt="Search" className={styles.icon} />
          <img src={User} alt="User" className={styles.icon} />
          <img src={Cart} alt="Cart" className={styles.icon} />
        </div>
      </div>
    </header>
  );
}
