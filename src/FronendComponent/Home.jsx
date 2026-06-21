import React from "react";
import FrontendLayout from "../FrontendLayout";
import H1 from "./H1";
import OurDeals from "./OurDeals";
import Pomplate from "./Pomplate";

function Home() {
  return (
    <>
      <div className="max-w-full">
        <FrontendLayout>
          <H1 />
          <OurDeals />
          <Pomplate />
        </FrontendLayout>
      </div>
    </>
  );
}

export default Home;
