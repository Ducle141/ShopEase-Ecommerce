import { Link } from "react-router-dom";

const Product = (props) => {
  const { id, title, images, category, price } = props.data;

  return (
    <div className="col-sm-3">
      <div className="card">
        <img src={images} className="card-img-top" alt={title} />
        <div className="card-body">
          <h5 className="card-title"> {title} </h5>
          <p className="card-text">
            <span className="badge badge-secondary"> {category?.name}</span>
          </p>
          <h2> {price} </h2>
          {/* <a href="#" className="btn btn-primary btn-block"> */}
          <Link to={`/products/${id}`} className="btn btn-primary btn-block">
            Show details
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Product;
