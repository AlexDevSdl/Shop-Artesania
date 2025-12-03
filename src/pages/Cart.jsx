import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import styles from "../css/Cart.module.css";

function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useProducts();

  if (cart.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <div className={styles.empty}>
          <img 
            src="https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500" 
            alt="Carrito vacío" 
            className={styles.emptyImg}
          />
          <h2>Tu carrito está vacío</h2>
          <p>Parece que aún no agregaste ninguna artesanía...</p>
          <Link to="/" className={styles.shopButton}>
            Ir a comprar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Tu Carrito</h1>

      <div className={styles.cartItems}>
        {cart.map(item => (
          <div key={item.id} className={styles.item}>
            <img src={item.image} alt={item.name} className={styles.itemImage} />

            <div className={styles.itemInfo}>
              <h3>{item.name}</h3>
              <p className={styles.price}>${item.price.toLocaleString("es-AR")} c/u</p>
            </div>

            <div className={styles.quantity}>
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>

            <div className={styles.subtotal}>
              ${(item.price * item.quantity).toLocaleString("es-AR")}
            </div>

            <button 
              onClick={() => removeFromCart(item.id)}
              className={styles.removeBtn}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.total}>
          <strong>Total: ${cartTotal.toLocaleString("es-AR")}</strong>
        </div>
        <div className={styles.actions}>
          <button onClick={clearCart} className={styles.clearBtn}>
            Vaciar carrito
          </button>
          <button className={styles.checkoutBtn}>
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;