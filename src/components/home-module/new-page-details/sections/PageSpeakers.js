import React, { useEffect, useState } from "react";
import apiService from "../../../../api/apiService";
import { getApiResponse } from "../../../../utils/helper";

const PageSpeakers = () => {
  const [formData, setFormData] = useState({});
  const [imageData, setImageData] = useState([]);
  useEffect(() => {
    getApi();
  }, []);
  const getApi = () => {
    apiService("page/get", "", "get")
      .then((result) => {
        if (result.data) {
          const data = getApiResponse(result.data);
          setFormData(data.speckersData);
          if (data.speckersData.images) {
            setImageData(data.speckersData.images);
          }
        }
      })
      .catch((err) => console.error(err));
  };
  return (
    <div>
      {imageData.length > 0 && (
        <>
          <div className="Speakers-head">
            <div className="event-speakers-lists text-center">
              <h1 style={{ color: "#fff" }}>
                {formData.title}
                {/* <span style={{ color: "#FFBB00" }}>Voices of Startup </span>
            Thiruvizha 2024 */}
              </h1>
              <p style={{ color: "#fff" }}>{formData.description}</p>
            </div>
            <marquee>
              <div className="row--banners mt-5">
                {imageData &&
                  imageData.length > 0 &&
                  imageData.slice(0, 10).map((item, i) => (
                    <div className="images-speak" key={i}>
                      <img
                        src={item.imageUrl}
                        alt="images"
                        className="specker-images"
                      />
                    </div>
                  ))}
              </div>
            </marquee>
            <marquee direction="right">
              <div className="row--banners mt-5 mb-5">
                {imageData &&
                  imageData.length > 10 &&
                  imageData.slice(11, 20).map((item, i) => (
                    <div className="images-speak" key={i}>
                      <img
                        src={item.imageUrl}
                        alt="images"
                        className="specker-images"
                      />
                    </div>
                  ))}
              </div>
            </marquee>
            <marquee>
              <div className="row--banners my-5">
                {imageData &&
                  imageData.length > 20 &&
                  imageData.slice(21, 100).map((item, i) => (
                    <div className="images-speak" key={i}>
                      <img
                        src={item.imageUrl}
                        alt="images"
                        className="specker-images"
                      />
                    </div>
                  ))}
              </div>
            </marquee>
          </div>
          <img
            src={"/images/Banner/Strip.png"}
            alt="strip"
            className="img-fluid"
          />
        </>
      )}
    </div>
  );
};

export default PageSpeakers;
