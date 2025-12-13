import { useState, useEffect } from "react"



export default function ShopPage() {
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
            <ul>
                {products.map((product) => (
                    <li key={product.id}>{product.title}</li>
                ))}
            </ul>
        </div>
    )
}
