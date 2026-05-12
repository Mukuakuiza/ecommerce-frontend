import {createContext, useContext, useState} from "react";

export const CartContext = createContext(null);

function CartProvider({children}){

    const [cartItems, setCartItems] =  useState([])


    function  addCart(productId){
        const existing = cartItems.find((item) => item.id === productId)

        if (existing){
            const curQuantity = existing.quantity;
            const updatedCartItems = cartItems.map((item)=> item.id === productId ? {id: productId, quantity: curQuantity + 1} : item)
            setCartItems(updatedCartItems)
        }else {
            setCartItems([...cartItems, {id: productId, quantity: 1}])
        }
    }

    return( <CartContext.Provider value={{cartItems, addCart}}>{children}</CartContext.Provider>)
}

//Costume hook
export function useCart(){
    const context = useContext(CartContext)
    return context;
}

export default CartProvider;