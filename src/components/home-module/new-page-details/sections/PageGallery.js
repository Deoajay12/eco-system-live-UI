import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { Box } from "@mui/material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import apiService from "../../../../api/apiService";
import { getApiResponse } from "../../../../utils/helper";

const PageGallery = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };
  const [formData, setFormData] = useState({});
  const [galleryData, setGalleryData] = useState([]);
  useEffect(() => {
    getApi();
  }, []);
  const getApi = () => {
    apiService("page/get", "", "get")
      .then((result) => {
        if (result.data) {
          const data = getApiResponse(result.data);
          setFormData(data?.galleryData);
          setGalleryData(data?.galleryData?.images);
        }
      })
      .catch((err) => console.error(err));
  };
  return (
    <>
      {galleryData?.length > 0 && (
        <div className="cm-bg-img-tiru">
          <div className="agenda-head">
            <h2>{formData.title}</h2>
            <Box sx={{ width: "100%", maxWidth: "1100px", mt: 5 }}>
              <Slider {...settings}>
                {galleryData &&
                  galleryData.map((card, index) => (
                    <div className="swip-crd-bg" key={index} sx={{ mx: 2 }}>
                      <img
                        src={card.imageUrl}
                        alt={card.imageName}
                        className="foreground-image"
                      />
                    </div>
                  ))}
              </Slider>
            </Box>
          </div>
        </div>
      )}
    </>
  );
};

export default PageGallery;
