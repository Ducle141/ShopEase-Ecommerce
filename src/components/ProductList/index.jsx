import react, { useState, useEffect } from 'react';
import axios from 'axios';
import Product from './Product'

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const fetchData = () => {
        axios
            .get("http://api.escuelajs.co/api/v1/products")
            .then((response) => setProducts(response.data))
            .catch((error) => console.error("Error fetching data:", error));
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="container">
            <h1 className="text-center"> All Products </h1>
            <div className="row">
                {products.map((product) => (
                    <Product key={product.id} data={product} />
                ))}
            </div>
        </div>
    )
}
export default ProductList;