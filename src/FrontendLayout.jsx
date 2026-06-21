import React, { useContext, useState } from "react";
import TopNavbar from "./FronendComponent/Reuseable/TopNavbar";
import MainNavbar from "./FronendComponent/Reuseable/MainNavbar";
import Footer from "./FronendComponent/Reuseable/Footer";
import { ShowContext } from "./createContect";

function FrontendLayout({ children }) {
  let [show, setShow] = useState(false);
  return (
    <>
      <ShowContext.Provider value={{ show, setShow }}>
        <div className="flex max-w-full min-h-screen flex-col">
          <header className="fixed top-0 z-20 w-full min-h-30 bg-white/90">
            <TopNavbar />
            <MainNavbar />
          </header>
          <main onClick={() => setShow(0)} className="flex-1 w-full mt-37 ">{children}</main>
          <footer className="w-full min-h-20 bg-gray-300/50">
            <Footer />
          </footer>
        </div>
      </ShowContext.Provider>
    </>
  );
}

export default FrontendLayout;
