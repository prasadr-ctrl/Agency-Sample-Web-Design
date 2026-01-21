import React from 'react'
import recentActivities from '../assets/Recent Activities.png'
import Happy from '../assets/happy.png'

function Section4() {
    return (
        <>
        <style jsx>{`
          @keyframes sway {
            0%, 100% { transform: rotate(-8deg); }
            50% { transform: rotate(8deg); }
          }
        `}</style>
        <section id="section4" className="relative lg:absolute px-6 lg:px-10 py-10 space-y-8 lg:space-y-12 w-full lg:w-[1317px] h-auto lg:h-[537px] lg:top-[1250px] lg:left-[123px]" style={{ opacity: 1 }}>
              <div className="flex flex-col items-center justify-center space-y-8 lg:flex-row lg:justify-start lg:space-y-0 lg:space-x-6">
                <div className="relative w-40 h-40 lg:w-14 lg:h-14 bg-[#08D3BB] rounded-full flex-shrink-0 flex items-center justify-center">
                  <img 
                    src={Happy}
                    alt="Happy"
                    className="w-[90px] h-[90px] lg:w-[30px] lg:h-[30px] opacity-100"
                    style={{ animation: 'sway 2s ease-in-out infinite' }}
                  />
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-[68px] lg:text-[17px] font-medium text-black leading-[1.75]">
                    Lorem Ipsum is simply dummy text
                  </p>
                  <p className="text-[62px] lg:text-[14px] text-[#868686] leading-[1.75]">
                    Lorem Ipsum is simply dummy text
                  </p>
                </div>
              </div>

              <div className="grid items-start grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-2">
                <div className="space-y-12 text-center lg:space-y-12 lg:text-left">
                  <h3 className="text-[85px] lg:text-[30px] font-semibold leading-[1.7] text-black">
                    Lorem Ipsum is simply dummy <br />text of the printing.
                  </h3>
                  <p className="text-[56px] lg:text-[16px] leading-[1.7] text-[#545454]">
                    KODEX TECHNOLOGY (PVT) LTD is a team of experienced <br />mobile and web applications and website builders <br />measuring
                    dozens of completed projects. We build and <br />develop mobile applications for several top platforms, <br />including
                    Android & IOS.
                  </p>
                </div>
                
                <div className="">
                  <img
                    src={recentActivities}
                    alt="Recent Activities"
                    className="w-full lg:w-[803px] h-auto lg:h-[537px] lg:-mt-40 object-cover"
                  />
                </div>
              </div>
        </section>
        </>
    )
}

export default Section4
