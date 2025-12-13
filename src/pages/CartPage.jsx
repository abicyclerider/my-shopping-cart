import { useOutletContext } from "react-router-dom"
import CartItem from "../components/CartItem"

export default function CartPage() {
    const { cart } = useOutletContext()
    return (
        <div>
            <h1>Cart!</h1>
            <div>
                {cart.map((item) => (
                    <CartItem item={item} key={item.product.id}/>
                ))}
            </div>
        </div>
    )
}
