import { useState, useEffect } from "react"
import ProductCard from "../components/ProductCard"
import { useOutletContext } from "react-router-dom"



export default function ShopPage() {
    const { addToCart } = useOutletContext()
    const [products, setProducts] = useState([])
    
    useEffect(() => {
        const fetchProducts = async () => {
        try {
            const response = await fetch('https://fakestoreapi.com/products?limit=10');
            if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            }
            const jsonData = await response.json();
            setProducts(jsonData);
        } catch (error) {
            console.error("Fetching error: ", error);
        }
        } 
        fetchProducts()
    }, [])

    return (
        <div>
            <h1>Products!</h1>
            <div>
                {products.map((product) => (
                    <ProductCard product={product} key={product.id} addToCart={addToCart}/>
                ))}
            </div>
        </div>
    )
}
