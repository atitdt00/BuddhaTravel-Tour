import React, { useEffect, useState } from "react";
import "./h1.css";
import { FaPlane } from "react-icons/fa";
import axios from "axios";
let API = "https://picsum.photos/v2/list/";
function H1() {
  const [data, setData] = useState([]);
  const [current, setCurrent] = useState(0);

  let fetchdata = async () => {
    let result = await axios.get(`${API}`);
    setData(result.data);
  };

  useEffect(() => {
    fetchdata();
    if (data.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === data.length - 1 ? 0 : prev + 1));
    }, 2000);
    return () => clearInterval(interval);
  }, [data]);
  return (
    <>
      <div className="mx-auto">
        {data.length > 0 && (
          <div
            className="flex bg-white/40 min-h-150 bg-center bg-cover object-fill transition-all duration-700 overflow-hidden p-10"
            style={{ backgroundImage: `url(${data[current].download_url})` }}
          >
            <div className="mx-auto min-h-90 flex flex-col">
              <div className="max-lg:hidden mx-auto max-w-100 min-h-110 p-5 bg-cyan-50 ">
                <div className="w-90">
                  <h1 className="font-bold text-3xl flex text-sky-500">
                    <i>
                      <FaPlane />
                    </i>{" "}
                    Plan Your Next Journey With Buddha Travel
                  </h1>
                  <div className="w-full border-b-3 border-sky-300"></div>
                  <p>
                    Tell us where you want to travel! We'll call you back with
                    best deals and personalised quotes
                  </p>
                </div>
                <div>
                  <form >
                    <div className="flex flex-col gap-2 ">
                      <div className="flex gap-3">
                        <input
                          className="myborder"
                          type="text"
                          placeholder="flying from"
                        />
                        <input
                          className=" myborder "
                          type="text"
                          placeholder="flying to"
                        />
                      </div>
                      <div className="myborder">
                        {" "}
                        <textarea
                          
                          name=""
                          id=""
                          placeholder="Equity Details"
                        ></textarea>
                      </div>
                      <div className=" flex flex-col gap-3">
                        <input
                          className="myborder "
                          type="text"
                          placeholder="Name"
                        />
                        <input
                          className="myborder"
                          type="number"
                          placeholder="Phone"
                        />
                        <input
                          className="myborder"
                          type="email"
                          placeholder="Email"
                        />
                      </div>
                      <button
                        className="rounded-2xl font-bold bg-blue-500"
                        type="submit"
                      >
                        Get Best Deals
                      </button>
                      <p className="text-sm">
                        We respect your privacy. No spam. Just travel deals.
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center max-w-full p-10 text-7xl font-bold text-gray-500 text-shadow-white text-shadow-lg">
              <h1 className="tracking-wide md:text-7xl">
              WELCOME TO
                 BUDDHA TRAVEL & TOUR
              </h1>
            </div>
          </div>
        )}
        <div className="mx-auto max-w-full min-h-110 p-10 lg:hidden bg-cyan-50">
          <div className="w-full">
            <h1 className="font-bold text-3xl flex text-sky-500">
              <i>
                <FaPlane />
              </i>{" "}
              Plan Your Next Journey With Buddha Travel
            </h1>
            <div className="w-full border-b-3 border-sky-300"></div>
            <p>
              Tell us where you want to travel! We'll call you back with best
              deals and personalised quotes
            </p>
          </div>
          <div>
            <form action="">
              <div className="flex flex-col gap-2 ">
                <div className="flex gap-3">
                  <input
                    className="myborder"
                    type="text"
                    placeholder="flying from"
                  />
                  <input
                    className=" myborder "
                    type="text"
                    placeholder="flying to"
                  />
                </div>
                <div className=" myborder">
                  {" "}
                  <textarea
                    className=""
                    name=""
                    id=""
                    placeholder="Equity Details"
                  ></textarea>
                </div>
                <div className=" flex flex-col gap-3">
                  <input
                    className=" myborder "
                    type="text"
                    placeholder="Name"
                  />
                  <input
                    className="  myborder"
                    type="number"
                    placeholder="Phone"
                  />
                  <input
                    className=" myborder"
                    type="email"
                    placeholder="Email"
                  />
                </div>
                <button
                  className="rounded-2xl font-bold bg-blue-500"
                  type="submit"
                >
                  Get Best Deals
                </button>
                <p className="text-sm">
                  We respect your privacy. No spam. Just travel deals.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default H1;
