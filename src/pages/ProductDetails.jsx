import {Link, useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {getProductById} from "../data/products.js";
import {useCart} from "../context/CartContext.jsx";

const ProductDetails = () => {
   const {id} = useParams()
    const [product, setProduct] = useState(null)
    const navigate = useNavigate()

    const {addCart, cartItems} = useCart();

    useEffect(()=>{
        const foundProduct = getProductById(id)

        if(!foundProduct){
            navigate("/")
            return;
        }
        setProduct(foundProduct)
    },[id])

    if (!product){
        return <h1>Loading....</h1>
    }

    const productInCart = cartItems.find((item)=>item.id === product.id);

    const productQuantity = productInCart ? `(${productInCart.quantity})` : "";

    return (
        <div className="page">
            <div className="container">
                <div className="product-detail">
                    <div className="product-detail-image">
                        <img src={product.image} alt={product.image}/>
                    </div>
                    <div className="product-detail-content">
                        <h1 className="product-card-name">{product.name}</h1>
                        <p className="product-card-price">{product.price}</p>
                        <p className="product-detail-description">{product.description}</p>
                        <button className="btn btn-primary" onClick={()=>addCart(product.id)}>Add to Cart {productQuantity}</button>
                        <Link className="btn" to="/">Go Back</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ProductDetails
