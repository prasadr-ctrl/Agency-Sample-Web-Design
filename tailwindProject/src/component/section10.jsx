import React from 'react'
import Group12 from '../assets/Group 12.png'

export default function section10() {
    return (
        <section id="section10" className="relative lg:absolute w-full lg:w-[1440px] h-auto lg:h-[268px] lg:top-[4600px] lg:left-0" style={{ opacity: 1 }}>
            <img
                src={Group12}
                alt="Group 12"
                className="hidden lg:block absolute w-[184px] h-[50px] top-45 right-25 opacity-100 z-10"
            />
 
            <footer className="py-16 bg-white">
                <div className="grid max-w-6xl grid-cols-1 gap-8 px-6 mx-auto text-center md:text-left md:grid-cols-3 md:gap-0">
                
                <div className="mx-auto md:mx-0">
                    <h3 className="text-[#003399] font-poppins font-bold text-[72px] md:text-lg mb-4">LOGO</h3>
                    <p className="text-[#545454] text-[56px] md:text-[15px] leading-relaxed mb-4">
                    Lorem Ipsum is simply dummy text of the <br />printing and typesetting industry.<br /><br />
                    </p>
                    <p className="text-[#545454] text-[56px] md:text-[15px]">@Lorem</p>
                </div>

                <div className="mx-auto md:mx-0">
                    <h4 className="mb-4 text-[72px] md:text-lg font-semibold text-black">About us</h4>
                    <ul className="space-y-2 text-[#545454] text-[56px] md:text-[15px]">
                    <li><a href="#" className="hover:text-[#1090CB] transition">Lorem</a></li>
                    <li><a href="#" className="hover:text-[#1090CB] transition">Portfolio</a></li>
                    <li><a href="#section8" className="hover:text-[#1090CB] transition">Careers</a></li>
                    <li><a href="#section10" className="hover:text-[#1090CB] transition">Contact us</a></li>
                    </ul>
                </div>

                <div className="mx-auto md:mx-0 md:-ml-8">
                    <h4 className="mb-4 text-[72px] md:text-lg font-semibold text-black">Contact us</h4>
                    <p className="text-[#545454] text-[56px] md:text-[15px] leading-relaxed mb-4">
                    Lorem Ipsum is simply dummy text <br />of the printing and typesetting <br />industry.
                    </p>
                    <p className="text-[#545454] text-[56px] md:text-[15px] mb-6">+908 89097 890</p>

                </div>

                </div>
                
                <div className="flex justify-center lg:hidden mt-8">
                    <img
                        src={Group12}
                        alt="Group 12"
                        className="w-[700px] h-[190px] opacity-100"
                    />
                </div>
            </footer>
            
            <div className="py-4 bg-white border-t border-gray-200">
                <p className="text-center text-[#686868] text-[48px] md:text-sm">
                    © 2025 Lorem | All rights reserved
                </p>
            </div>
        </section>
    )
}
