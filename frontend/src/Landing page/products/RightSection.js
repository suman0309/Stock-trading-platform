import React from 'react'

function RightSection({imageURL,productName,productDescription,learnMore,linkName}) {
    return ( 
        <div className='container mt-5'>
            <div className='row align-items-center'>
                <div className='col-4 mt-5'>
                    <div className='row-2 mt-5'></div>
                    <h1 className='fs-4 mb-4 mt-5' style={{color: "#424242"}}  >{productName}</h1>
                    <p className='fs-6 mb-4' style={{fontSize: "24px",lineHeight: "1.8",color: "#424242"}} >{productDescription}</p>
                    <div>
                    <a href={learnMore}  style={{textDecoration:"none"}} >{linkName} →</a>
                    <div className='row-2'></div>
                    </div>
                    </div>
                     <div className='col-1'></div>
                    <div className='col-6 mt-2'>
                    <img  src={imageURL} ></img>
                </div>
                    
                </div>
            </div>
        
     );
}

export default RightSection;