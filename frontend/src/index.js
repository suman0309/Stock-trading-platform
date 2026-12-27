import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './Landing page/home/HomePage';
import Signup from './Landing page/signup/Signup';
import Products from './Landing page/products/Products';
import PricingPage from './Landing page/pricing/PricingPage'
import SupportPage from './Landing page/support/SupportPage';
import AboutPage from './Landing page/about/AboutPage';

//react router dom
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Navebar from './Landing page/Navebar';
import Footer from './Landing page/Footer';
import NotFound from './Landing page/notfound';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <BrowserRouter>
    <Navebar/>
      <Routes>
          <Route path='/' element={<HomePage/>}></Route>
          <Route path='/Signup' element={<Signup/>}></Route>
          <Route path='/Products' element={<Products/>}></Route>
          <Route path='/Pricing' element={<PricingPage/>}></Route>
          <Route path='/About' element={<AboutPage/>}></Route>
          <Route path='/Support' element={<SupportPage/>}></Route>
          <Route path='*' element={<NotFound/>}/>
      </Routes>
    <Footer/>
 </BrowserRouter>
);

