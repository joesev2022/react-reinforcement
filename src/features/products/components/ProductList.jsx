import ProductCard from "./ProductCard";

export default function ProductList({onAddToCart}) {
  const products = [
    { id: 1, name: "Laptop Pro", price: 999.99, category: "Electrónica", inStock: true },
    { id: 2, name: "Mouse Inalámbrico", price: 29.99, category: "Accesorios", inStock: false },
    { id: 3, name: "Teclado Mecánico", price: 79.99, category: "Accesorios", inStock: true },
  ]

  /* const handleAddToCart = (product) => {
    console.log( `Product ${product.name} added to cart` );
  } */

  return (
    <div className="product-list-container">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          {...product} 
          onAddToCart={() => { onAddToCart(product) }}
        />
      ))}
    </div>
  );
}