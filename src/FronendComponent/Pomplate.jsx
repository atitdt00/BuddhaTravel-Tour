import React from "react";

function Pomplate() {
  return (
    <>
      <div className="mx-auto max-w-[1400px] flex justify-center gap-15  p-20">
        <div className="max-w-140 min-h-110 outline-1 outline-black/20 outline-offset-5">
          <img className="aspect-10/9 bg-cover bg-center"
            src="https://cdn-ilanopl.nitrocdn.com/xmNDdMjagchxEjNypzrIVGeNBAgyEVej/assets/images/optimized/rev-231bf6e/buddhatravelandtours.com/wp-content/uploads/2023/12/Nepal-to-Other-Countries.png"
            alt=""
          />
        </div>
        <div >
          <div className="flex items-center gap-2 outline-1 outline-black/20 outline-offset-5 py-3 px-6 ">
            <div>
              {" "}
              <img
                width={50}
                height={40}
                alt=""
                nitro-lazy-src="https://cdn-ilanopl.nitrocdn.com/xmNDdMjagchxEjNypzrIVGeNBAgyEVej/assets/images/optimized/rev-6109eb3/buddhatravelandtours.com/wp-content/uploads/2023/12/cropped-Buddha-Final-Logo-1.jpg"
                class="lazyloaded"
                decoding="async"
                src="https://cdn-ilanopl.nitrocdn.com/xmNDdMjagchxEjNypzrIVGeNBAgyEVej/assets/images/optimized/rev-6109eb3/buddhatravelandtours.com/wp-content/uploads/2023/12/cropped-Buddha-Final-Logo-1.jpg"
              />
            </div>
            <div >
              <h1 className="text-2xl font-medium text-sky-300">Buddha Travel and Tour - Nepal</h1>
              <p className="text-sm">1200 Followers</p>
            </div>
          </div>
          <div >
            <div >
              <div >
                <icon></icon>
                <h6></h6>
              </div>
              <div >
                <i></i>
                <p></p>
              </div>
            </div>
            <div >

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Pomplate;
