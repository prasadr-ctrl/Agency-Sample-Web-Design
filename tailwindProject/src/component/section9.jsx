import React from 'react'
import PaiChart from '../assets/Pai Chart.png'
import Star from '../assets/Star.png'

function Section9() {
    const handleSubscribe = () => {
        window.open("/thankyou", "_blank");
    };

    return (
        <>
        <style>{`
            @keyframes starSpin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
            }
        `}</style>
        <section id="section9" className="relative lg:absolute bg-[#E8F4FA] py-20 w-full lg:w-[1440px] h-auto lg:h-[578px] lg:top-[3950px] lg:left-0" style={{ opacity: 1 }}>
            <img
                src={PaiChart}
                alt="Pie Chart"
                className="absolute w-[140px] h-[140px] lg:w-[54px] lg:h-[54px] opacity-100"
                style={{ top: '138px', left: '989px', animation: 'float 3s ease-in-out infinite' }}
            />

            <img
                src={Star}
                alt="Star"
                className="absolute w-[200px] h-[200px] lg:w-[80px] lg:h-[80px] -top-24 lg:top-[-42px] left-[190px] opacity-100"
                style={{
                    animation: 'starSpin 5s linear infinite'
                }}
            />
            
            <div className="relative z-10 max-w-4xl px-6 mx-auto text-center">
                <h2 className="font-poppins font-semibold text-[75px] lg:text-[30px] leading-[170%] text-[#252525] mb-10">
                <br /><br />Lorem Ipsum is simply dummy <br /> text of the printing.
                </h2>

                <div className="flex flex-col items-center justify-center w-full gap-4 sm:flex-row">
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full sm:w-[500px] h-[90px] sm:h-[67px] bg-white rounded-[10px] shadow-[0_4px_84px_0_rgba(0,0,0,0.07)] font-poppins text-[28px] sm:text-[16px] text-[#787878] px-6 outline-none"
                />
                <button onClick={handleSubscribe} className="w-full sm:w-[173px] h-[110px] sm:h-[67px] bg-black text-white rounded-[10px] font-poppins font-medium text-[42px] sm:text-[16px] hover:bg-[#333] transition">
                    SUBSCRIBE
                </button>
                </div>
            </div>
        </section>
        </>
    )
}

export default Section9