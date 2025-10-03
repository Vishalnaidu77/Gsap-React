import React from 'react'

const HeroSection = () => {
  return (
    <section className='bg-main-bg'> 
        <div className="hero-container">
            <img 
            src="/images/hero-img.png" 
            alt="hhero-img" 
            className='absolute bottom-0 left-1/2 -translate-1/2 object-suto scale-100 md:scale-150'/
            >
            <div className="hero-content">
                <div className="overflow-hidden">
                    <h1 className='hero-title'>Freaking Delicious</h1>
                </div>
                <div style={{
                }} 
                className='hero-text-scroll'>

                </div>
            </div>
        </div>
    </section>
  )
}

export default HeroSection