import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { FaFacebookF, FaPhoneVolume, FaViber } from "react-icons/fa";
import { FaSquareWhatsapp } from "react-icons/fa6";
import { IoMdMail, IoMdPhonePortrait } from "react-icons/io";
import Flag from "react-flagkit";
import "./TopNavbar.css";
import { Us, Np, In, Cn, Jp, Ro } from "react-flags-select";
import FrontendLayout from "../../FrontendLayout";
import { ShowContext } from "../../createContext";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

const languages = [
  { name: "Nepali", code: <Np /> },
  { name: "Hindi", code: <In /> },
  { name: "Chines", code: <Cn /> },
  { name: "Japanese", code: <Jp /> },
  { name: "Romania", code: <Ro /> },
];

function TopNavbar() {
  const { show, setShow } = useContext(ShowContext);
  const ref = useRef(null);

  // toggle
  const toggle = () => setShow((prev) => !prev);

  // click outside close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <>
      <div
        ref={ref}
        className="w-full bg-blue-500 "
      >
        <div className="flex flex-col md:flex-row max-w-full items-center text-[17px] font-bold">
          <div className="flex flex-wrap text-white items-center flex-1 w-auto">
            <div className="text-lg flex items-center ">
              <a className="border-r-[0.1pt] p-2 md:p-5">
                <FaFacebookF />
              </a>
              <a className="border-r-[0.1pt] p-2 md:p-5">
                <FaSquareWhatsapp />
              </a>
              <a className="border-r-[0.1pt] p-2 md:p-5">
                <FaViber />
              </a>
            </div>
            <div className="pl-3 flex justify-center items-center gap-3 text-lg md:text-base tracking-normal">
              <a className="flex items-center">
                <i>
                  <FaPhoneVolume />
                </i>
                <p className="max-md:hidden">+9779868892772</p>
              </a>
              <a className=" flex items-center">
                <i>
                  <IoMdPhonePortrait />
                </i>
                <p className="max-md:hidden">+9779821662020</p>
              </a>
              <a className="flex items-center">
                <i>
                  <IoMdMail />
                </i>
                <p className="max-md:hidden">atitdt00@gmail.com</p>
              </a>
            </div>

            <div className="border-l px-4 py-4 text-white">
              <button href="" className=" hover:text-[#5fba1a]">
                AU
              </button>
            </div>
            <div className="border-l border-r-[0.1px] px-4 py-4 text-white">
              <button href="" className=" hover:text-[#5fba1a]">
                NZ
              </button>
            </div>
            <div className="relative min-h-10  min-w-10 ml-1 border-white px-1 py-1 ">
              <button
                className=" bg-white px-4 md:px-8 py-3 
                flex justify-around gap-2 md:gap-10 items-center
                transition-all duration-700 ease-in-out
                "
                onClick={() => setShow(!show)}
              >
                <div className="flex items-center gap-3 text-black hover:text-[#5fba1a]">
                  <Us /> <span>English</span>
                </div>
                <span
                  className={`transition-transform ${show ? "rotate-180" : ""} text-black w-5 bg-green-300`}
                >
                  <MdOutlineKeyboardArrowDown />
                </span>
              </button>
              <div
                className={`absolute top-14 left-0 ml-1 z-10 w-52 bg-gray-300 overflow-y-auto  text-[#000] overflow-hidden transition-all origin-top duration-500 ease-linear ${show ? "opacity-100 max-h-[300px]" : "max-h-0 opacity-50 "} `}
              >
                <ul className="flex flex-col md:pr-17 ">
                  {languages.map((a, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 p-3 py-2 m-0.5 w-52 hover:bg-white hover:text-[#5fba1a]"
                    >
                      <i className="text-2xl">{a.code}</i>
                      <a>{a.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="bg-[#5fba1a] w-full md:w-auto  min-h-15 flex items-center justify-center text-base px-4">
            <a>Get a free callback</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default TopNavbar;
