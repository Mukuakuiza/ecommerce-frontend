import {Link} from "react-router-dom";
import {useCart} from "../context/CartContext.jsx";


const ProductCart = ({product}) => {
    const {addCart, cartItems} = useCart()

    const productInCart = cartItems.find((item)=>item.id === product.id);
    const productQuantity = productInCart ? `(${productInCart.quantity})` : "";
    return (
        <div className="product-card" >
            <img src={product.image} alt="Product" className="product-card-image"/>
            <div className="product-card-content">
                <h3 className="product-card-name">{product.name}</h3>
                <p className="product-card-price">R{product.price}</p>
                <div className="product-card-actions">
                    <Link className="btn btn-secondary" to={`/products/${product.id}`}>View Details</Link>
                    <button className="btn btn-primary" onClick={()=> addCart(product.id)}>Add to Cart {productQuantity}</button>
                </div>
            </div>
        </div>
    )
}
export default ProductCart
