import React, { useEffect, useState } from "react";
import apiService from "../../../../api/apiService";
import { getApiResponse } from "../../../../utils/helper";
import { Grid } from "@mui/material";

const PageAddress = () => {
  const [formData, setFormData] = useState({});
  useEffect(() => {
    getApi();
  }, []);
  const getApi = () => {
    apiService("page/get", "", "get")
      .then((result) => {
        if (result.data) {
          const data = getApiResponse(result.data);
          setFormData(data.addressData);
        }
      })
      .catch((err) => console.error(err));
  };
  const extractMapUrl = (iframeHtml) => {
    if (!iframeHtml) return "#"; // Fallback in case of empty input

    // Extract the src URL from the iframe
    const srcMatch = iframeHtml.match(/src="([^"]+)"/);
    if (srcMatch && srcMatch[1]) {
      let embedUrl = srcMatch[1];

      // Extract and convert to a Google Maps link
      return convertToMapsUrl(embedUrl);
    } else {
      console.error("Invalid map link");
      return "#"; // Prevent errors
    }
  };

  const convertToMapsUrl = (embedUrl) => {
    try {
      // Extract latitude & longitude in decimal degrees format
      let latLngMatch =
        embedUrl.match(/!3d([0-9.-]+)!4d([0-9.-]+)/) || // Some URLs use !3d<lat>!4d<lng>
        embedUrl.match(/!2d([0-9.-]+)!3d([0-9.-]+)/); // Some use !2d<lng>!3d<lat>

      if (latLngMatch) {
        const latitude = latLngMatch[2]; // Ensure correct order (Lat, Lng)
        const longitude = latLngMatch[1];

        // Construct the correct Google Maps URL with decimal degrees
        return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
      }

      console.error("Coordinates not found in embed URL");
      return "#"; // Fallback in case of failure
    } catch (error) {
      console.error("Error converting map URL:", error);
      return "#";
    }
  };

  const handleRedirectmap = (url) => {
    if (!url || url === "#") {
      console.error("Invalid URL");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      {formData?.title && (
        <>
          <div className="video-bg1">
            <Grid
              container
              direction="row"
              alignItems="flex-end"
              justifyContent="center"
              spacing={2}
            >
              <Grid
                xs={12}
                sm={12}
                md={12}
                lg={12}
                xl={12}
                sx={{
                  textAlign: "center",
                  color: "black",
                  fontWeight: "900",
                  fontSize: "50px",
                }}
              >
                {" "}
                <h2>ADDRESS</h2>
              </Grid>
              <Grid item xs={12} sm={12} md={7} lg={7} xl={7}>
                <div className="this-mdu">
                  <h2>
                    {formData.title}
                    {/* This Time in <br />
                <span>மதுரை!</span> */}
                  </h2>
                  <p>{formData.description}</p>
                </div>
                <div className="card-containers">
                  <div className="map-location">
                    <div>
                      <h2 className="location-title">Location</h2>
                      <h3 className="location-name">{formData.venue}</h3>
                      <p className="location-address">{formData.address}</p>
                      <button
                        className="button-effect"
                        onClick={() =>
                          handleRedirectmap(extractMapUrl(formData.mapLink))
                        }
                      >
                        Get Direction
                      </button>
                    </div>
                    <div className="dis-map-thi">
                      <img
                        src={formData.addressImageUrl}
                        alt="mdu-map"
                        className="mdu-map-ig"
                      />
                    </div>
                  </div>
                </div>
              </Grid>
              <Grid item xs={12} sm={12} md={5} lg={5} xl={5}>
                {formData.mapLink ? (
                  <div
                    className="main_map"
                    dangerouslySetInnerHTML={{
                      __html: formData.mapLink,
                    }}
                  ></div>
                ) : (
                  <div className="main_map">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=YOUR_DEFAULT_MAP"
                      style={{ borderRadius: "15px", border: 0, width: "100%" }}
                      title="google-map"
                      // width="500"
                      // height="350"
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                )}
              </Grid>
            </Grid>
          </div>
          <div className="strip-img-div">
            <img
              src={"/images/Banner/Strip.png"}
              alt="strip"
              className="strip-img"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default PageAddress;
