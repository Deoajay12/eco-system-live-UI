import React, { useEffect, useState } from "react";
// import { Autoplay, Navigation } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
import apiService from "../../../../api/apiService";
import { getApiResponse } from "../../../../utils/helper";
import Slider from "react-slick";
import { Box, Grid } from "@mui/material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const PageCulturals = () => {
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
  const [formData, setFormData] = useState([]);
  useEffect(() => {
    getApi();
  }, []);
  const getApi = () => {
    apiService("page/get", "", "get")
      .then((result) => {
        if (result?.data) {
          const data = getApiResponse(result.data);
          setFormData(data?.culturalData?.culturals);
        }
      })
      .catch((err) => console.error(err));
  };
  return (
    <>
      {formData && formData.length > 0 && (
        <div className="video-bg">
          <div className="startups-fests">
            <Box sx={{ width: "100%", maxWidth: "1100px", mt: 5 }}>
              <Grid xs={12} sm={12} md={12} lg={12} xl={12} sx={{textAlign: 'center',color: 'white', fontSize: '50px',marginTop: '-50px',fontWeight: '900'}}> <h2>CULTURALS</h2></Grid>
              <Slider {...settings}>
                {formData.map((list, index) => (
                  <Grid key={index}>
                    <div className="swiper-item text-center">
                      <img src={list.culturalImageUrl} alt="Startup Pitches" />
                      <h3>{list.name}</h3>
                    </div>
                  </Grid>
                ))}
              </Slider>
            </Box>
          </div>
        </div>
      )}
    </>
  );
};

export default PageCulturals;
