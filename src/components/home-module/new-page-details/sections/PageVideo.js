import { Button, Grid } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa6";
import apiService from "../../../../api/apiService";
import { getApiResponse } from "../../../../utils/helper";
import ReactPlayer from "react-player";

const PageVideo = () => {
  const playerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [formData, setFormData] = useState([]);

  useEffect(() => {
    getApi();
  }, []);

  const getApi = () => {
    apiService("page/get", "", "get")
      .then((result) => {
        if (result.data) {
          const data = getApiResponse(result.data);
          setFormData(data.videoData);
        }
      })
      .catch((err) => console.error(err));
  };

  const handlePlayPause = () => {
    if (playerRef.current) {
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div>
      {formData?.videoThumbnailUrl && (
        <>
          <div className="video-bg">
            <Grid
              container
              direction="row"
              alignItems="center"
              justifyContent="center"
              spacing={2}
            >
              <Grid xs={12} sm={12} md={12} lg={12} xl={12} sx={{textAlign: 'center',fontSize: '50px',fontWeight: '900',color: 'black'}}><h2>VIDEO</h2></Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
                <div className="containerv1">
                  <div className="gradient-background">
                    {!isPlaying && (
                      <img
                        src={formData.videoThumbnailUrl}
                        className="image-thumbnail"
                        alt="thumbnail-image"
                      />
                    )}

                    <ReactPlayer
                      ref={playerRef}
                      url={`https://www.youtube.com/watch?v=${formData.videoSrc}`}
                      controls
                      width="100%"
                      height="160px"
                      playing={isPlaying} // This makes ReactPlayer play/pause
                      className="video"
                    />
                    <button className="play-button" onClick={handlePlayPause}>
                      {isPlaying ? <FaPause /> : <FaPlay />}
                    </button>
                  </div>
                </div>
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
                <div>
                  <h1 className="video-heading mb-3">{formData.heading}</h1>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: formData.description,
                    }}
                  ></div>
                </div>
              </Grid>
            </Grid>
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

export default PageVideo;
