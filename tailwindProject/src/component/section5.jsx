import React from 'react'
import Frame23 from '../assets/Frame 23.png'
import Happy from '../assets/happy.png'


function Section5() {
    return (
        <>
        <style jsx>{`
          @keyframes sway {
            0%, 100% { transform: rotate(-8deg); }
            50% { transform: rotate(8deg); }
          }
        `}</style>
        <section id="section5" className="relative lg:absolute w-full lg:w-[1311px] h-auto lg:h-[521px] px-6 py-10 lg:py-20 lg:top-[1750px] lg:left-0" style={{ opacity: 1 }}>

            <div className="grid items-start h-full grid-cols-1 gap-8 lg:gap-24 lg:grid-cols-2">
                <div className="flex items-center justify-center order-2 h-full lg:order-1">
                    <img
                      src={Frame23}
                      alt="Frame23"
                      className="w-full h-auto max-w-full lg:max-w-[650px] max-h-full lg:max-h-[550px] object-contain"
                    />
                </div>
                
                <div className="flex flex-col justify-center h-full space-y-12 lg:space-y-12 max-w-full lg:max-w-[500px] mx-auto lg:ml-auto text-center lg:text-left order-1 lg:order-2">
                    <div className="flex flex-col items-center justify-center space-y-8 lg:flex-row lg:justify-start lg:items-start lg:space-y-0 lg:space-x-6">
                      <div className="relative w-40 h-40 lg:w-14 lg:h-14 rounded-full bg-[#1090CB] flex-shrink-0 flex items-center justify-center">
                        <img 
                          src={Happy}
                          alt="Happy"
                          className="w-[90px] h-[90px] lg:w-[30px] lg:h-[30px]"
                          style={{ animation: 'sway 2s ease-in-out infinite' }}
                        />
                      </div>
                      <div className="text-center lg:text-left">
                        <p className="text-[68px] lg:text-[17px] font-medium leading-[1.75] text-black">
                          Lorem Ipsum is simply dummy text
                        </p>
                        <p className="text-[62px] lg:text-[14px] font-normal leading-[1.75] text-[#868686]">
                          Lorem Ipsum is simply dummy text
                        </p>
                      </div>
                    </div>

                    <h2 className="text-[85px] lg:text-[30px] font-semibold leading-[1.7] text-black">
                      Lorem Ipsum is simply dummy <br />text of the printing.
                    </h2>

                    <p className="text-[56px] lg:text-[16px] font-normal leading-[1.7] text-[#545454]">
                      KODEX TECHNOLOGY (PVT) LTD is a team of experienced <br />mobile and web applications and website builders  <br />measuring dozens of completed projects. We build and  <br />develop mobile applications for several top platforms,  <br />including Android & IOS.
                    </p>
                </div>
                
               
            </div>
        </section>
        </>
    )
}

export default Section5