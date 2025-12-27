import React from 'react'
import Product from './Product'
const ProductsList = ({productsData}) => {
  return (
    <>
        {
            productsData.map((elem,index)=>{
                return <Product key={elem.id} item={elem}/> 
            })
        }
    </>
  )
}

export default ProductsList