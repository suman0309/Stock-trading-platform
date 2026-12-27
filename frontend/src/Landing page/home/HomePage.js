import React from 'react'
import Hero from './Hero';
import Awards from './Awards';
import Stats from './Stats';
import Pricicng from './Pricing';
import Education from './Education';
import OpeanAccount from '../OpenAccount';
import Navebar from '../Navebar';
import Footer from '../Footer';

function HomePage() {
    return ( 
        <>
        {/* <Navebar/> */}
        <Hero/>
        <Awards/>
        <Stats/>
        <Pricicng/>
        <Education/>
        <OpeanAccount/>
        
        {/* <Footer/> */}
        </>
     );

}

export default HomePage;