import { NavLink } from "react-router-dom";
import styles from "../css/Navbar.module.css";
import { useProducts } from "../context/ProductContext";

function Navbar() {
    const { cartCount } = useProducts();
  return (
    <nav className={styles.Navbar}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo}>Artesanías Shop</NavLink>

        <div className={styles.navLinks}>
          <NavLink to="/" className={({ isActive }) =>  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink } >
            Productos
          </NavLink>

          <NavLink to="/agregar" className={({ isActive }) =>  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink } >
            Agregar
          </NavLink>

          <NavLink to="/carrito" className={({ isActive }) =>  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink } >
            Carrito 
            {cartCount > 0 && (<span className={styles.cartBadge}>{cartCount}</span>)}
          </NavLink>

          <NavLink to="/contacto" className={({ isActive }) =>  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink } >
            Contacto
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;