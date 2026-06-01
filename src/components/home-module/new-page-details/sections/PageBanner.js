import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { Box, Grid } from "@mui/material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import apiService from "../../../../api/apiService";
import { getApiResponse } from "../../../../utils/helper";

const PageBanner = ({ path }) => {
  const [formData, setFormData] = useState([]);
  const settings = {
    dots: true,
    infinite: formData.length > 1, // Disable infinite scroll if there's only one item
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: formData.length > 1, // Disable autoplay for one item
    autoplaySpeed: 3000,
    focusOnSelect: false,
  };

  useEffect(() => {
    getApi();
  }, []);
  const getApi = () => {
    apiService("page/get", "", "get")
      .then((result) => {
        if (result.data) {
          const data = getApiResponse(result.data);
          setFormData(data?.bannerData?.images);
        }
      })
      .catch((err) => console.error(err));
  };
  return (
    <>
      {formData && formData.length > 0 && (
        <Grid
          container
          direction="row"
          alignItems="center"
          justifyContent="flex-start"
          spacing={2}
        >
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Box
              sx={{
                width: "100%",
                maxWidth: path === "admin" ? "1300px" : "1530px",
                mx: "auto",
                overflow: "hidden",
              }}
            >
              <Slider {...settings}>
                {formData.map((banner) => (
                  <Box
                    key={banner.id}
                    sx={{
                      position: "relative",
                      height: "100vh",
                      background: `url(${banner.imageUrl}) center/cover no-repeat`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  ></Box>
                ))}
              </Slider>
            </Box>
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default PageBanner;
