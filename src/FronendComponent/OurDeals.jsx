import React from "react";
import airplane from "../images/airplane.png";
import hotel from "../images/hotel.png";
import sunbed from "../images/sunbed.png";
let imgs = [{icon: airplane, name: "Flight"}, {icon:hotel, name: "Hotel"}, {icon: sunbed, name: "Holiday"}];
let heading= []

function OurDeals() {
  return (
    <>
      <div >
        <div className="mx-auto p-10">
          <div >
            <h1 className="text-center text-5xl font-bold p-10 text-blue-500/80">The Leading Nepal Travel Agency in kathmandu</h1>
          </div>
          <div >
            <h1 className="text-center text-5xl font-bold pb-10 text-blue-500/80">Our Deals</h1>
          </div>
          <div className="flex flex-col lg:flex-row flex-wrap justify-center items-center gap-5">
            {imgs.map((a, index) => (
              <div key={index} className="max-w-100 bg-sky-500 px-30 py-20 rounded-tl-lg rounded-b-lg">
                <div className="flex flex-col gap-10 items-center">
                  <i>
                    <img src={a.icon} width={200} height={50} alt="images" />
                  </i>
                  <span className="text-2xl text-white font-bold">{a.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default OurDeals;
