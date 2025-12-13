export default function ProductCard({ product, addToCart }) {
    return (
        <div>
            <h1>{product.title}</h1>
            <img src={product.image} alt={product.title} />
            <p>Price: {product.price}</p>
            <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
    )
}
