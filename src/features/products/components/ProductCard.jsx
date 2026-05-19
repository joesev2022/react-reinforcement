import { formatPrice } from '../../../utils/formatPrice'

export default function ProductCard({name, price, category, inStock, onAddToCart}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{formatPrice(price)}</p>
      <p>{category}</p>
      <span style={{ 
        backgroundColor: inStock ? '#16a34a' : '#dc2626',
        color: 'white',
        padding: '2px 8px',
        borderRadius: '9999px',
        fontSize: '12px'
      }}>
        {inStock ? 'In stock' : 'Out of stock'}
      </span>
      <button onClick={onAddToCart} disabled={!inStock}>Add to cart</button>
    </div>
  )
}
