import React from "react";
import PageBanner from "../sections/PageBanner";
import PageVideo from "../sections/PageVideo";
import PageAbout from "../sections/PageAbout";
import PageCulturals from "../sections/PageCulturals";
import PageSpeakers from "../sections/PageSpeakers";
import PageAddress from "../sections/PageAddress";
import PageGallery from "../sections/PageGallery";
import PagePartners from "../sections/PagePartners";
const MainPage = ({ path }) => {
  return (
    <>
      {" "}
      <PageBanner path={path} />
      <PageVideo />
      <PageAbout />
      <PageCulturals />
      <PageSpeakers />
      <PageAddress />
      <PageGallery />
      <PagePartners />
    </>
  );
};

export default MainPage;
