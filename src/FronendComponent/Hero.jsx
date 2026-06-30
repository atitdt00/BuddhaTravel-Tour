import React, { useEffect, useState } from "react";
import { FaPlane } from "react-icons/fa";
import axios from "axios";
let API = "https://picsum.photos/v2/list/";
function Hero() {
  const [data, setData] = useState([]);
  const [current, setCurrent] = useState(0);

  let fetchdata = async () => {
    let result = await axios.get(`${API}`);
    setData(result.data);
  };

  useEffect(() => {
    if (data.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev === data.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [data]);
  useEffect(() => {
    fetchdata();
  }, []);
  return (
    <>
        {data.length > 0 && (
          <div
            className="flex justify-center items-center max-h-screen w-full bg-center bg-cover overflow-hidden object-center p-4 md:p-10 lg:p-20"
            style={{
              backgroundImage: `url(${data[current]?.download_url || ""})`,
            }}
          >
            <div className="min-h-90 flex flex-col">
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
                  <form className="flex flex-col gap-3 py-5">
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-5">
                      <input
                        className="w-full border border-gray-950/35 rounded"
                        type="text"
                        placeholder="flying from"
                      />
                      <input
                        className="w-full border border-gray-950/35 rounded"
                        type="text"
                        placeholder="flying to"
                      />
                    </div>
                    <div className="flex flex-col gap-3 md:gap-5">
                      {" "}
                      <textarea
                        className="w-full border border-gray-950/35 rounded"
                        name=""
                        id=""
                        placeholder="Equity Details"
                      ></textarea>
                    </div>
                    <div className=" flex flex-col gap-3">
                      <input
                        className="w-full border border-gray-950/35 rounded"
                        type="text"
                        placeholder="Name"
                      />
                      <input
                        className="w-full border border-gray-950/35 rounded"
                        type="number"
                        placeholder="Phone"
                      />
                      <input
                        className="w-full border border-gray-950/35 rounded"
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
                  </form>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center max-w-full p-10 text-7xl font-bold text-gray-500 text-shadow-white text-shadow-lg">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl tracking-wide text-center">
                WELCOME TO BUDDHA TRAVEL & TOUR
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
              deals and personalized quotes
            </p>
          </div>
          <div>
            <form className="flex flex-col gap-3 py-5">
              <div className="flex flex-col sm:flex-row gap-3 md:gap-5">
                <input
                  className="w-full border border-gray-950/35 rounded"
                  type="text"
                  placeholder="flying from"
                />
                <input
                  className="w-full border border-gray-950/35 rounded"
                  type="text"
                  placeholder="flying to"
                />
              </div>
              <div className="flex flex-col gap-3 md:gap-5">
                {" "}
                <textarea
                  className="w-full border border-gray-950/35 rounded"
                  name=""
                  id=""
                  placeholder="Equity Details"
                ></textarea>
              </div>
              <div className=" flex flex-col gap-3">
                <input
                  className="w-full border border-gray-950/35 rounded"
                  type="text"
                  placeholder="Name"
                />
                <input
                  className="w-full border border-gray-950/35 rounded"
                  type="number"
                  placeholder="Phone"
                />
                <input
                  className="w-full border border-gray-950/35 rounded"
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
            </form>
          </div>
        </div>
    </>
  );
}

export default Hero;
