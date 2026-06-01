import { Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import apiService from "../../../../api/apiService";
import { getApiResponse } from "../../../../utils/helper";

const PageAbout = () => {
  const [formData, setFormData] = useState({});
  useEffect(() => {
    getApi();
  }, []);
  const getApi = () => {
    apiService("page/get", "", "get")
      .then((result) => {
        if (result.data) {
          const data = getApiResponse(result.data);
          setFormData(data.aboutData);
        }
      })
      .catch((err) => console.error(err));
  };
  return (
    <Grid>
      {formData?.aboutImageUrl && (
        <>
          <Grid className="cm-bg-img-tiru">
            <Grid className="whole-blog-div">
              <Grid
                container
                direction="row"
                alignItems="center"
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
                    fontSize: "50px",
                    fontWeight: "900",
                    color: "white",
                  }}
                >
                  <h2>ABOUT</h2>
                </Grid>
                <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
                  <img
                    src={formData.aboutImageUrl}
                    alt="About"
                    className="img-cm-tiru"
                  />
                </Grid>
                <Grid item xs={12} sm={12} md={8} lg={8} xl={8}>
                  <Grid className="blog-para-cm">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: formData.description,
                      }}
                    ></div>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <img src={"/images/Banner/Strip.png"} alt="strip" class="img-fluid" />
        </>
      )}
    </Grid>
  );
};

export default PageAbout;
