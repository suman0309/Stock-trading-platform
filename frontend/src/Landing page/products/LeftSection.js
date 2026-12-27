import React from 'react'

function LeftSection({imageURL,productName,productDescription,tryDemo,learnMore,googlePlay,appStore}) {
    return ( 
        <div className='container mt-5 mb-5'>
            <div className='row'>
                <div className='col-6 mt-5 mb-5'>
                    <img src={imageURL} ></img>
                </div>

                <div className='col-2'></div>
                <div className='col-4  mt-5'>
                    <h1 className='fs-4 mb-4 mt-5' style={{color: "#424242"}}>{productName}</h1>
                    <p className='fs-6 mb-4' style={{fontSize: "24px",lineHeight: "1.8",color: "#424242"}} >{productDescription}</p>
                    <div>
                    <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo →</a>
                    <a href={learnMore}  style={{marginLeft:"80px",textDecoration:"none"}} >Learn More →</a>
                    </div>
                    <div className='mt-3'>
                    <a href={googlePlay}><img src="media/images/googlePlayBadge.svg"></img></a>
                    <a href={appStore}  style={{marginLeft:"30px"}} ><img src="media/images/appstoreBadge.svg"></img></a>
                    </div>
                    
                </div>
            </div>
        </div>
     );
}

export default LeftSection;