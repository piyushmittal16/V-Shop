import React from 'react'
import Home from './pages/home/Home.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Nav from './components/nav/Nav.jsx';
import Footer from "./components/footer/Footer.jsx"
import Shop from "../src/pages/shop/Shop.jsx"
import Cart from "../src/pages/cart/Cart.jsx";
import Contact from "../src/pages/contact/Contact.jsx";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Shop" element={<Shop />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App