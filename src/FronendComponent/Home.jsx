import React from "react";
import FrontendLayout from "../FrontendLayout";
import OurDeals from "./OurDeals";
import Pomplate from "./Pomplate";
import Hero from "./Hero";

function Home() {
  return (
    <>
      <FrontendLayout>
          <Hero />
          <OurDeals />
          <Pomplate />
      </FrontendLayout>
    </>
  );
}

export default Home;
