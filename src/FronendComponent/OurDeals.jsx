import React from "react";
import airplane from "../images/airplane.png";
import hotel from "../images/hotel.png";
import sunbed from "../images/sunbed.png";
let imgs = [
  { icon: airplane, name: "Flight" },
  { icon: hotel, name: "Hotel" },
  { icon: sunbed, name: "Holiday" },
];

function OurDeals() {
  return (
    <>
      <div className="w-full bg-taupe-600 p-10">
        <div>
          <h1 className="text-center text-2xl sm:text-3xl md:text-5xl font-bold p-10 text-blue-500/80">
            The Leading Nepal Travel Agency in kathmandu
          </h1>
        </div>
        <div>
          <h1 className="text-center text-2xl sm:3xl md:text-5xl font-bold pb-10 text-blue-500/80">
            Our Deals
          </h1>
        </div>
        <div className="flex justify-center max-sm:flex-col flex-wrap gap-5">
          {imgs.map((a, index) => (
            <div
              key={index}
              className="w-full sm:w-80 bg-sky-500  rounded-tl-lg rounded-b-lg"
            >
              <div className="flex flex-col gap-10 items-center p-10">
                <i>
                  <img src={a.icon} className="w-24 md:w-48 h-auto" alt="images" />
                </i>
                <span className="text-2xl text-white font-bold">{a.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default OurDeals;
