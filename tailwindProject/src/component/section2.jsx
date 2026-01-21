import React from "react";
import websiteContent from "../assets/website-content 1.png";
import seoTag from "../assets/seo-tag 1.png";
import immersiveImg from "../assets/immersive 1.png";
import codingImg from "../assets/coding (1) 1.png";
import frame20 from "../assets/Frame 20.png";

const Section2 = () => {
  const services = [
    {
      title: "Web Application",
      description: "Lorem Ipsum is simply",
      img: websiteContent,
      bgColor: "bg-[#EFEAFF]",
    },
    {
      title: "SEO",
      description: "Lorem Ipsum is simply",
      img: seoTag,
      bgColor: "bg-[#ECFFDA]",
    },
    {
      title: "AR/VR Solutions",
      description: "Lorem Ipsum is simply",
      img: immersiveImg,
      bgColor: "bg-[#DAE6FF]",
    },
    {
      title: "Mobile Applications",
      description: "Lorem Ipsum is simply",
      img: codingImg,
      bgColor: "bg-[#FFE5DA]",
    },
  ];

  return (
    <section id="section2" className="relative lg:absolute w-full pt-42 lg:pt-16 lg:top-[800px] lg:left-[-100px] max-w-7xl px-4" style={{ right: '0', margin: '0 auto' }}>
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <div key={service.title} className="flex justify-start p-4 lg:justify-center lg:p-6 group lg:block">
            <div className="flex flex-row items-start mb-4 space-x-48 text-left lg:space-x-4 lg:items-start">
              <div
                className={`max-w-[420px] lg:max-w-[266px] p-14 lg:p-4  ${service.bgColor} rounded-[20px] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform -mt-[8px]`}
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-40 h-40 lg:w-12 lg:h-12"
                />
              </div>
              <div className="flex-1 mt-4 lg:ml-3 lg:mt-0">
                <h3 className="font-poppins text-[76px] lg:text-[20px] font-medium text-black  whitespace-nowrap">
                  {service.title}
                </h3>
                <p className="font-poppins text-[58px] lg:text-[15px] text-[#969696] leading-[175%] whitespace-nowrap">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <img
        src={frame20}
        alt="Frame 20"
        className="hidden lg:block absolute left-[-30px] top-[-530px] w-[58px] h-[640px] opacity-200 -z-10"
      />

    </section>
  );
};

export default Section2;