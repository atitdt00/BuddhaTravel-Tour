import React, { useState } from "react";
import "./mainnavbar.css";
import { FaAngleDown } from "react-icons/fa";

function MainNavbar() {
  const [show, setShow] = useState(false);
  return (
    <>
      <div className=" mx-auto w-full min-h-20 shadow-xl">
        <div className="mx-auto px-5 min-h-20 flex justify-between items-center ">
          <div className="text-2xl">
            <a className="flex flex-col" href="">
              <img
                width={200}
                height={70}
                alt=""
                nitro-lazy-src="https://cdn-ilanopl.nitrocdn.com/xmNDdMjagchxEjNypzrIVGeNBAgyEVej/assets/images/optimized/rev-6109eb3/buddhatravelandtours.com/wp-content/uploads/2023/12/cropped-Buddha-Final-Logo-1.jpg"
                class="lazyloaded"
                decoding="async"
                src="https://cdn-ilanopl.nitrocdn.com/xmNDdMjagchxEjNypzrIVGeNBAgyEVej/assets/images/optimized/rev-6109eb3/buddhatravelandtours.com/wp-content/uploads/2023/12/cropped-Buddha-Final-Logo-1.jpg"
              />
            </a>
          </div>
          <div className="link hidden md:flex justify-evenly max-md:overflow-hidden items-center gap-5 font-bold text-[#868686] tracking-[0.2em]">
            <a >HOME</a>
            <a >ABOUT</a>
            <a >FLIGHT</a>
            <a >HOTEL</a>
            <a >HOLIDAY</a>
            <a >TOUR</a>
            <div className="relative px-2">
              <span className="flex gap-2 items-center hover:cursor-pointer peer">Others <FaAngleDown /></span>
              <div className="absolute top-full px-10 left-0 z-10 bg-gray-50 text-blue-500 origin-top opacity-0  peer-hover:opacity-100 transition-all duration-500 flex flex-col">
                <span className=" p-2">INSURANCE</span><hr />
                <span className=" p-2">Car Hire</span><hr />
                <span className=" p-2">Blog</span><hr />
                <span className=" p-2">Others</span>
              </div>
            </div>
            <a href="">CONTACT</a>
          </div>
          <div className="bg-sky-500 px-4 py-2 cursor-pointer text-balance lg:text-lg lg:tracking-wider rounded-b-lg rounded-tl-lg drop-shadow-xl/30 max-lg:hidden">
            <a href="">Get a Quote</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default MainNavbar;
