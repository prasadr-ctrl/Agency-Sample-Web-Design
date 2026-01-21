import React from 'react'
import ellipseBg from '../assets/Frame 19.png'
import Frame21 from '../assets/Frame 21.png'
import ellipse5 from '../assets/Ellipse 5.png'


function Hero() {
    return (
        <section className="w-full min-h-screen lg:h-[743px] bg-[#1090CB1A] py-20 px-6 overflow-hidden">
            <div className="mx-auto max-w-7xl">
                <div className="grid items-center grid-cols-1 gap-24 lg:gap-12 lg:grid-cols-2">
                    
                    <div className="relative z-10 order-2 space-y-16 lg:space-y-8 lg:order-1">
                        <img 
                            src={ellipse5}
                            alt="Ellipse Background"
                            className="absolute -top-40 -left-69 w-[400px] h-[400px] opacity-70 z-0"
                        />
                        <h1 className="font-poppins text-[98px] md:text-[40px] font-semibold leading-[130%] lg:leading-[120%] max-w-[100%] lg:max-w-[540px] text-black -mt-20 text-center lg:text-left">
                            Experienced{' '}
                            <span className="text-[#1090CB]">mobile and web </span>
                            applications and website builders measuring.
                        </h1>

                        <p className="font-poppins text-[60px] lg:text-[16px] text-[#5C5C5C] leading-[180%] lg:leading-[204%] max-w-[100%] lg:max-w-[540px] text-center lg:text-left mx-auto lg:mx-0">
                            KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & iOS.
                        </p>

                        <div className="flex flex-col items-center gap-4 pt-4 sm:flex-row sm:items-start">
                            <a 
                                href="#section10"
                                className="w-[580px] h-[155px] lg:w-[193px] lg:h-[51px] bg-[#1090CB] text-white text-[62px] lg:text-base rounded-[10px] flex items-center justify-center font-poppins font-medium hover:bg-[#0e82b8] transition-colors"
                            >
                                Contact us
                            </a>
                            <a 
                                href="#section7"
                                className="w-[580px] h-[155px] lg:w-[193px] lg:h-[51px] border border-[#1090CB] text-[#1090CB] text-[62px] lg:text-base rounded-[10px] flex items-center justify-center font-poppins font-medium hover:bg-[#1090CB] hover:text-white transition-all"
                            >
                                View more
                            </a>
                        </div>
                    </div>

                    <div className="relative flex justify-center order-1 lg:justify-end lg:order-2">
                        <div className="relative">
                            <img 
                                src={ellipseBg}
                                alt="Hero Illustration"
                                className="-mt-56 w-[800px] md:w-[500px] lg:w-[556px] h-auto z-10 relative"
                            />
                            <img 
                                src={Frame21}
                                alt="Decorative Element"
                                className="hidden lg:block absolute -right-20 bottom-0 w-[47px] h-[366px] z-20"
                            />
                            <img 
                                src={ellipse5}
                                alt="Ellipse Background"
                                className="absolute -top-[70px] -right-[-50px] w-[350px] h-[350px] z-5 opacity-100"
                            />

                        </div>
                    </div>

                </div>
            </div>
        </section>      
    )
}

export default Hero
