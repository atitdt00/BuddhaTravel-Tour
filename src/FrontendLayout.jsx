import React, { useContext, useState } from "react";
import TopNavbar from "./FronendComponent/Reuseable/TopNavbar";
import MainNavbar from "./FronendComponent/Reuseable/MainNavbar";
import Footer from "./FronendComponent/Reuseable/Footer";
import { ShowContext } from "./createContext";

function FrontendLayout({ children }) {
  let [show, setShow] = useState(false);
  return (
      <ShowContext.Provider value={{ show, setShow }}>
        <div className="w-full flex min-h-screen flex-col">
          <header className="sticky top-0 z-20 w-full" >
            <TopNavbar />
            <MainNavbar />
          </header>
          <main onClick={() => setShow(0)} className="flex-1 w-full pt-[6px] ">{children}</main>
          <footer className="bg-gray-300/50">
            <Footer />
          </footer>
        </div>
      </ShowContext.Provider>
  );
}

export default FrontendLayout;
