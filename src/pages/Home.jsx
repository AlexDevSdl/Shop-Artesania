import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import styles from "../css/Home.module.css";

function Home() {
  const { products } = useProducts();
  const { addToCart } = useProducts();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Nuestras Artesanías</h1>
        <p className={styles.subtitle}>
          Hechas con amor, manos y tradición
        </p>
        <Link to="/agregar" className={styles.addButton}>
          + Agregar nuevo producto
        </Link>
      </header>

      {products.length === 0 ? (
        <div className={styles.empty}>
          <img
            src="https://images.unsplash.com/photo-1583512603806-077998240c7a?w=400"
            alt="Artesano trabajando"
            className={styles.emptyImg}
          />
          <p className={styles.emptyText}>
            Aún no hay productos en la tienda.<br />
            ¡Sé el primero en compartir tu arte!
          </p>
          <Link to="/agregar" className={styles.emptyButton}>
            Agregar el primer producto
          </Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {products.map((product) => (
            <div key={product.id} className={styles.card}>
              <div className={styles.imageContainer}>
                <img
                  src={product.image}
                  alt={product.name}
                  className={styles.image}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/400x300.png?text=Sin+imagen";
                  }}
                />
                <div className={styles.priceTag}>
                  ${product.price.toLocaleString("es-AR")}
                </div>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.description}>
                  {product.description.length > 100
                    ? product.description.substring(0, 100) + "..."
                    : product.description}
                </p>

                <div className={styles.actions}>
                  <button className={styles.cartBtn} onClick={() => addToCart(product)}>
                    Agregar al carrito
                  </button>
                  <button className={styles.favBtn} title="Favorito">
                    ♡
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;