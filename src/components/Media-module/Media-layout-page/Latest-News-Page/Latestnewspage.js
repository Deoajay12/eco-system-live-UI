import { Pagination, Stack, Grid, Divider } from "@mui/material";
import React, { useContext, useState } from "react";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import DataContext from "../../../../context/DataContext";
import Mediafilter from "../Mediafilter";
import Norecordsfound from "../../../common-pages/Norecordsfound";

const Latestnewspage = () => {
  const { setPageLoading, para } = useContext(DataContext);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [showAllBlogs, setShowAllBlogs] = useState(20);
  useDidMountEffect(() => {
    listApi();
  }, [page, searchInputValue, categoryId, showAllBlogs]);
  const [eventList, setEventList] = useState([]);
  const showViewMoreButton = eventList.length > showAllBlogs;
  const listApi = () => {
    setEventList([]);
    setPageLoading(true);
    var req = {
      searchString: searchInputValue,
      categoryId: categoryId,
      listSize: showAllBlogs,
      pageNumber: page,
    };
    apiService(`news/home/list`, req, "unauthpost")
      .then((result) => {
        setPageLoading(false);
        if (result && result.data) {
          if (result.data.news) {
            setEventList(result.data.news);
            setTotalPage(result.data.totalPages);
          }
        }
      })
      .catch((err) => {});
  };
  const handleChange = (event, value) => {
    setPage(value);
  };
  const [showFull, setShowFull] = useState(false);
  const toggleReadMore = () => {
    setShowFull(!showFull);
  };
  const wordLimit = 40;
  const truncateText = (text, wordLimit) => {
    const words = text.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : text;
  };
  const handleupdatelist = () => {
    if (totalPage > 1) {
      setShowAllBlogs(showAllBlogs + 20);
    } else {
      setShowAllBlogs(20);
    }
  };
  return (
    <>
      <div className="event-title">
        <h2 className="event-titles">Latest News & Updates</h2>
        <div className="event-line">
          <img src="/images/event-line.png" alt="" />
        </div>
      </div>
      <div className="container">
        <table
          className="table"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <tbody>
            {eventList.length > 0 ? (
              eventList.map((item, index) => (
                <tr key={index}>
                  <td
                    style={{
                      padding: "0.75rem",
                      verticalAlign: "top",
                      width: "150px",
                    }}
                  >
                    <div>
                      <img
                        src={item.fileName}
                        alt=""
                        className="img-fluid news-img"
                      />
                    </div>
                  </td>
                  <td style={{ padding: "0.75rem", verticalAlign: "top" }}>
                    <div className="news-letter-details">
                      <div className="d-flex">
                        <div>
                          <h5>{item.title}</h5>
                          <p className="news-letter-para">
                            {showFull
                              ? item.description
                              : truncateText(item.description, wordLimit)}

                            {item.description.split(" ").length > wordLimit && (
                              <span
                                onClick={toggleReadMore}
                                style={{ cursor: "pointer", color: "#083fb2" }}
                              >
                                {showFull ? "Read Less" : "Read More..."}
                              </span>
                            )}
                          </p>
                          <p className="news-letter-source font-sm">
                            Source : {item.source}
                          </p>
                        </div>
                        <div></div>
                      </div>
                    </div>
                  </td>
                  <td
                    className="bloggings-tabled"
                    style={{
                      padding: "0.75rem",
                      verticalAlign: "top",
                      width: "120px",
                    }}
                  >
                    <div className="bloggings-dates">
                      <span className="ml-auto font-sm">{item.date}</span>
                    </div>
                  </td>
                  <div className="grid-border"></div>
                </tr>
              ))
            ) : (
              <Norecordsfound name="Latest News Not Found" />
            )}
          </tbody>
        </table>
        {eventList.length >= 20 && (
          <div className="text-center">
            <button
              onClick={handleupdatelist}
              style={{
                backgroundColor: "rgb(8, 63, 178)",
                color: "#fff",
                fontSize: "12px",
                padding: "8px 20px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {totalPage > 1 ? "View More" : "View Less"}
            </button>
          </div>
        )}
        {/* <div className="text-center">
          {totalPage > 1 ? (
            <div className="event-pagination">
              <Stack spacing={2}>
                <Pagination
                  count={totalPage}
                  page={page}
                  onChange={handleChange}
                />
              </Stack>
            </div>
          ) : (
            <></>
          )}
        </div> */}
      </div>
    </>
  );
};

export default Latestnewspage;
