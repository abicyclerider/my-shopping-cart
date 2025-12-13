export default function CartItem({ item }) {
    return (
        <div>
            <h1>{item.product.title}</h1>
            <img src={item.product.image} alt={item.product.title} />
            <p>Price: ${item.product.price}</p>
            <p>Quantity: {item.quantity}</p>
            <p>Total: ${(item.product.price * item.quantity).toFixed(2)}</p>
        </div>
    )
}
