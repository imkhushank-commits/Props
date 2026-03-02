import React from 'react'
import ProductCard from './components/ProductCard'

const App = () => {
  return (
    <div>
      <ProductCard 
      ProductName="iPhone 15"
      Price={79999}
      Rating={4.5}
      Image ="https://www.gsmarena.com/apple_iphone_15_pro-pictures-12557.php"
      />
      <ProductCard 
      ProductName="iPhone 16"
      Price={80000}
      Rating={4.5}
      Image ="https://www.gsmarena.com/apple_iphone_15_pro-pictures-12557.php"
      />
      <ProductCard 
      ProductName="iPhone 16"
      Price={80000}
      Rating={4.5}
      Image ="https://www.gsmarena.com/apple_iphone_15_pro-pictures-12557.php"
      />
    </div>
  )
}
export default App