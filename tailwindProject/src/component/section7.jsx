import React from "react";
import BellAngle from "../assets/Bell Angle.png";
import ellipse4 from "../assets/Ellipse 4.png";

export default function Section7() {
  const handleViewMore = () => {
    window.open("/services", "_blank");
  };

  return (
    <section id="section7" className="relative lg:absolute w-full lg:w-[1194px] h-auto lg:h-[459px] px-4 py-8 lg:px-0 lg:py-0 lg:top-[3050px] lg:left-[123px]" style={{ opacity: 1 }}>
      
      <div className="relative lg:absolute bg-[#F4F4F4] rounded-2xl p-8 flex flex-col items-center text-center justify-between w-full lg:w-[572px] h-auto lg:h-[459px] mb-8 lg:mb-0 lg:top-0 lg:left-0">
        <div className="mt-8">
          <h3 className="font-poppins font-semibold text-[75px] lg:text-[25px] leading-[170%] text-[#252525] mb-8">
            Lorem Ipsum is simply <br /> dummy text.
          </h3>
          <p className="font-poppins text-[52px] lg:text-[16px] leading-[170%] text-[#545454] mb-16 lg:mb-8">
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced <br />
            mobile and web applications and website builders <br />
            measuring dozens of completed projects. We build and <br />
            develop mobile applications for several top platforms, <br />
            including Android & IOS.
          </p>
        </div>
        <button onClick={handleViewMore} className="bg-[#1090CB] text-white font-poppins font-medium text-[44px] lg:text-[16px] rounded-[10px] hover:bg-[#0d7bb0] transition w-[380px] lg:w-[153px] h-[105px] lg:h-[49px] mt-8 lg:mt-0">
          View More
        </button>
      </div>



      <div className="relative lg:absolute bg-[#1090CB] rounded-2xl p-8 flex flex-col items-center text-center justify-between w-full lg:w-[572px] h-auto lg:h-[459px] lg:top-0 lg:left-[622px] text-white overflow-visible">

        <img
          src={BellAngle}
          alt="Bell Angle"
          className="absolute w-[240px] h-[240px] lg:w-[160.26px] lg:h-[160.26px] opacity-100 z-10 -top-28 right-4 lg:-top-[82px] lg:right-[28px]"
          style={{
            animation: 'bellSwing 1.4s ease-in-out infinite',
            transformOrigin: 'top center'
          }}
        />
        <style jsx>{`
          @keyframes bellSwing {
            0%, 100% { transform: rotate(-25deg); }
            50% { transform: rotate(25deg); }
          }
        `}</style>
        <div className="mt-8">
          <h3 className="font-poppins font-semibold text-[75px] lg:text-[25px] leading-[170%] mb-8">
            Lorem Ipsum is simply <br /> dummy text.
          </h3>
          <p className="font-poppins text-[52px] lg:text-[16px] leading-[170%] mb-16 lg:mb-8">
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced <br />
            mobile and web applications and website builders <br />
            measuring dozens of completed projects. We build and <br />
            develop mobile applications for several top platforms, <br />
            including Android & IOS.
          </p>
        </div>
        <button onClick={handleViewMore} className="bg-white text-[#1090CB] font-poppins font-medium text-[44px] lg:text-[16px] rounded-[10px] hover:bg-gray-100 transition w-[380px] lg:w-[153px] h-[105px] lg:h-[49px] mt-8 lg:mt-0">
          View More
        </button>
      </div>

      <img
        src={ellipse4}
        alt="Ellipse Background"
        className="hidden lg:block absolute w-[497px] h-[505px] -z-10"
        style={{ top: '94px', right: '-100px', opacity: 150 }}
      />
    </section>
  );
}
