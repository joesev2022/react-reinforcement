import { formatPrice } from '../../../utils/formatPrice'
export default function CartSummary({cart, onClearCart}) {
  const total = cart.reduce((acc, product) => acc + product.price, 0)
  return (
    <div>
      <h2>Carrito</h2>
      <p>Cantidad total de productos: {cart.length}</p>
      <li>Lista de productos agregados:
        <ul>
          {cart.map((product, index) => (
            <li key={index}>{product.name}</li>
          ))}
        </ul>
      </li>
      <p>Total a pagar: {formatPrice(total)}</p>
      <button onClick={onClearCart} disabled={cart.length === 0}>
        Vaciar Carrito
      </button>
    </div>
  )
}
