import React from "react";
const Product = ({item})=>{
    return(
        <>
            <div>
                <img src={item.thumbnail} alt="image" />
                <h3>{item.description}</h3>
                <span>{item.price}</span>
            </div>
        </>
    )
}
export default Product;
