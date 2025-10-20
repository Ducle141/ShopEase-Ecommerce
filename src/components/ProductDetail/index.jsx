import React, { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/actions/cart-actions";

const ProductDetail = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    const fetchData = () => {
      axios
        .get(`https://api.escuelajs.co/api/v1/products/${id}`)
        .then((response) => setProduct(response.data))
        .catch((error) => console.error("error fetching data: ", error));
    };

    fetchData();
  }, [id]);

  const onAddToCartHandler = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <div className="wrapper">
            <img
              src={product.images?.[0]}
              alt={product.title}
              className="img-fluid"
            />
          </div>
        </div>
        <div className="col-md-6">
          <h2 className="card-title">{product.title}</h2>
          <p className="card-text">
            <span className="badge badge-secondary">
              {product.category?.name}
            </span>
          </p>
          <p className="mt-3">{product.description}</p>
          <h3 className="text-success">${product.price}</h3>
          <button
            onClick={onAddToCartHandler}
            className="btn btn-primary btn-lg mt-3"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
