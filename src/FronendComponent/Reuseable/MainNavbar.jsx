import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa";
import logo from "../../images/FullLogo.jpg";
import { IoMdMenu } from "react-icons/io";

function MainNavbar() {
  const [show, setShow] = useState(false);
  return (
    <>
      <div className="w-full bg-white min-h-20 shadow-xl">
        <div className="px-5 flex justify-between items-center">
          <div className="text-2xl p-2">
            <a className="" href="">
              <img className="h-15 w-20" src={logo} alt="logo" />
            </a>
          </div>
          <div className="">
            <div className="md:hidden" >
              <IoMdMenu onClick={()=>setShow(!show)}/>
            </div>
            <div className={`absolute top-full left-0 w-full md:hidden z-10 flex-col p-10 justify-evenly items-center bg-white shadow-lg gap-5 font-bold text-[#868686] tracking-[0.15em] ${show ? "flex" : "hidden"}`}>
              <a className="hover:text-[#165BC4]">HOME</a>
              <a className="hover:text-[#165BC4]">ABOUT</a>
              <a className="hover:text-[#165BC4]">FLIGHT</a>
              <a className="hover:text-[#165BC4]">HOTEL</a>
              <a className="hover:text-[#165BC4]">HOLIDAY</a>
              <a className="hover:text-[#165BC4]">TOUR</a>
              <div className="relative px-2 group">
                <span className="flex gap-2 items-center cursor-pointer">
                  Others <FaAngleDown />
                </span>
                <div className="absolute top-full px-10 left-0 z-10 hidden bg-white text-blue-500 shadow-lg group-hover:flex  flex-col">
                  <span className=" p-2">INSURANCE</span>
                  <hr />
                  <span className=" p-2">Car Hire</span>
                  <hr />
                  <span className=" p-2">Blog</span>
                  <hr />
                  <span className=" p-2">Others</span>
                </div>
              </div>
              <a href="">CONTACT</a>
            </div>
          </div>
          <div className="hidden md:flex justify-evenly max-md:overflow-hidden items-center gap-5 font-bold text-[#868686] tracking-[0.15em]">
            <a className="hover:text-[#165BC4]">HOME</a>
            <a className="hover:text-[#165BC4]">ABOUT</a>
            <a className="hover:text-[#165BC4]">FLIGHT</a>
            <a className="hover:text-[#165BC4]">HOTEL</a>
            <a className="hover:text-[#165BC4]">HOLIDAY</a>
            <a className="hover:text-[#165BC4]">TOUR</a>
            <div className="relative px-2 group">
              <span className="flex gap-2 items-center cursor-pointer">
                Others <FaAngleDown />
              </span>
              <div className="absolute top-full px-10 left-0 z-10 hidden bg-white text-blue-500 shadow-lg group-hover:flex  flex-col">
                <span className=" p-2">INSURANCE</span>
                <hr />
                <span className=" p-2">Car Hire</span>
                <hr />
                <span className=" p-2">Blog</span>
                <hr />
                <span className=" p-2">Others</span>
              </div>
            </div>
            <a href="">CONTACT</a>
          </div>
          <div className="bg-sky-500 px-4 py-2 cursor-pointer text-balance lg:text-lg lg:tracking-wider  rounded-b-lg rounded-tl-lg drop-shadow-xl/30 max-lg:hidden">
            <a href="">Get a Quote</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default MainNavbar;
