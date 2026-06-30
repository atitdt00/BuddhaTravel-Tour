import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { IoMdShareAlt } from "react-icons/io";

function Pomplate() {
  return (
    <>
      <div className="max-w-[1400px] flex  justify-center gap-15 p-20">
        <div className="max-w-140 min-h-110 outline-1 outline-black/20 outline-offset-5 ">
          <img
            className="aspect-10/9 bg-cover bg-center"
            src="https://cdn-ilanopl.nitrocdn.com/xmNDdMjagchxEjNypzrIVGeNBAgyEVej/assets/images/optimized/rev-231bf6e/buddhatravelandtours.com/wp-content/uploads/2023/12/Nepal-to-Other-Countries.png"
            alt=""
          />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2 border border-black/10 py-3 px-6 max-h-20">
            <div>
              {" "}
              <img
                width={50}
                height={40}
                alt=""
                nitro-lazy-src="https://cdn-ilanopl.nitrocdn.com/xmNDdMjagchxEjNypzrIVGeNBAgyEVej/assets/images/optimized/rev-6109eb3/buddhatravelandtours.com/wp-content/uploads/2023/12/cropped-Buddha-Final-Logo-1.jpg"
                decoding="async"
                src="https://cdn-ilanopl.nitrocdn.com/xmNDdMjagchxEjNypzrIVGeNBAgyEVej/assets/images/optimized/rev-6109eb3/buddhatravelandtours.com/wp-content/uploads/2023/12/cropped-Buddha-Final-Logo-1.jpg"
              />
            </div>
            <div className="">
              <h1 className="text-2xl font-medium text-sky-300">
                Buddha Travel and Tour - Nepal
              </h1>
              <p className="text-sm">1200 Followers</p>
            </div>
          </div>
          <div className="bg-gray-100 rounded-sm flex-1">
            <section className="flex justify-between bg-gray-200 p-2">
              <div className="border border-gray-400  flex items-center">
                <i>
                  <FaFacebookSquare />
                </i>
                <h6>Follow Page</h6>
              </div>
              <div className="border border-gray-400 bg-gray-300 flex items-center">
                <i>
                  <IoMdShareAlt />
                </i>
                <p>share</p>
              </div>
            </section>
            <section>
              <div></div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

export default Pomplate;
