import React from 'react'

const ProductCard = ({ProductName,Price,Image,Rating}) => {
  return (
    <div className='ProductCard'>
        <h3>ProductName :-{ProductName} </h3>
        <h3>Price :-{Price} </h3>
        <h3>Image :-{Image} </h3>
        <h3>Rating :-{Rating} </h3>
    </div>
  )
}
export default ProductCard