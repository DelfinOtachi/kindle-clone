import React from "react";
import BestSellers from "../components/BestSellers";
import NewReleases from "../components/NewReleases";
import AmazonOriginals from "../components/AmazonOriginals";
import NewNoteworthy from "../components/NewNoteworthy";
import KindleUnlimited from "../components/KindleUnlimited";
import MoreToExplore from "../components/MoreToExplore";
import Header from "../components/Header";  // Import the Header
import NavTabs from "../components/NavTabs";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Header /> {/* Add the header here */}
      <NavTabs />
      <BestSellers />
      <NewReleases />
      <AmazonOriginals />
      <NewNoteworthy />
      <KindleUnlimited />
      <MoreToExplore />
      <Footer />
    </>
  );
};

export default Home;
