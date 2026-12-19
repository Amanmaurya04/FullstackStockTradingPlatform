import React from 'react';
import { useNavigate } from "react-router-dom"




function Hero() {
   const navigate = useNavigate();
    return ( 
     <div className='container p-3 p-md-5 '>
<div className='row text-center'>
    <img src="/media/images/homeHero.png" alt='heroImg' className='mb-5'/>

    <h1 className='mt-7'>Invest in Everything</h1>
    <p>Online platform to invest in stocks, derivatives, mutual funds</p>
    <button onClick={() => navigate("/signup")} className='p-3 btn btn-primary fs-5 mb-5 cta-btn cta-btn-lg'>Signup Now</button>
</div>

     </div>
     );
}

export default Hero;