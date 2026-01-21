import React from 'react'
import Beneoshop from '../assets/beneoshop.png'
import Caspio from '../assets/caspio.png'
import HyperGrid from '../assets/hyperGrid.png'
import Leotrippi from '../assets/leotrippi.png'
import ellipse6 from '../assets/Ellipse 6.png'

function Section8() {
    return (
        <section id="section8" className="relative lg:absolute w-full lg:w-[1085px] h-auto lg:h-[234px] px-6 py-16 lg:top-[3600px] lg:left-[155px]" style={{ opacity: 1 }}>
            <img 
                src={ellipse6}
                alt="Ellipse 6"
                className="hidden lg:block absolute -top-40 -left-40 w-[247px] h-[505px] z-0 opacity-100"
            />
            <h2 className="font-poppins font-medium text-[68px] lg:text-[24px] leading-[159%] text-black text-center mb-8 lg:-mt-18 relative z-10">
                You will be in good Company
            </h2>

            <div className="relative z-10 grid items-center justify-center grid-cols-2 gap-4 lg:flex lg:gap-29">
                <img
                    src={Beneoshop}
                    alt="Beneoshop"
                    className="w-[400px] h-[400px] lg:w-[185px] lg:h-[185px] object-contain opacity-100 ml-38 lg:ml-0"
                />
                <img
                    src={Caspio}
                    alt="Caspio"
                    className="w-[400px] h-[400px] lg:w-[185px] lg:h-[185px] object-contain opacity-100 ml-28 lg:ml-0"
                />
                <img
                    src={HyperGrid}
                    alt="HyperGrid"
                    className="w-[400px] h-[400px] lg:w-[185px] lg:h-[185px] object-contain opacity-100 ml-38 lg:ml-0"
                />
                <img
                    src={Leotrippi}
                    alt="Leotrippi"
                    className="w-[400px] h-[400px] lg:w-[185px] lg:h-[185px] object-contain opacity-100 ml-28 lg:ml-0"
                />
            </div>
        </section>
    )
}

export default Section8