import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'

import ProductPage from './Pages/ProductDetails'
import BuyNowPage from './Pages/BuyNowDetails'
import ShoppingCartPage from './Pages/ShoppingCart'
import ShopProduct from './Pages/ShopProduct'
import WishlistPage from './Pages/Wishlist'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopProduct />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/buy" element={<BuyNowPage />} />
        <Route path="/cart" element={<ShoppingCartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
     
      </Routes>
    </BrowserRouter>
  )
}

export default App;
