import { Pagination, Stack, Grid } from "@mui/material";
import React, { useContext, useState } from "react";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import DataContext from "../../../../context/DataContext";
import Mediafilter from "../Mediafilter";
import Norecordsfound from "../../../common-pages/Norecordsfound";

const MediaGallery = () => {
    const { setPageLoading } = useContext(DataContext)
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [searchInputValue, setSearchInputValue] = useState("");
    const [categoryId, setCategoryId] = useState("");
    useDidMountEffect(() => {
        listApi();
    }, [page, searchInputValue, categoryId]);
    const [eventList, setEventList] = useState([]);

    const listApi = () => {
        setEventList([])
        setPageLoading(true)
        var req = {
            searchString: searchInputValue,
            listSize: 12,
            pageNumber: page,
        };
        apiService(`gallery/image/home/list`, req, "unauthpost")
            .then((result) => {
                setPageLoading(false)
                if (result && result.data) {
                    if (result.data.galleryimages) {
                        setEventList(result.data.galleryimages);
                        setTotalPage(result.data.totalPages)
                    }
                }
            })
            .catch((err) => { });
    };
    const handleChange = (event, value) => {
        setPage(value);
    };
    return (
        <>
            <div className="event-title">
                <h2 className="event-titles">Media Gallery</h2>
                <div className="event-line">
                    <img src="/images/event-line.png" alt="" />
                </div>
            </div>
            <Grid container direction="row" alignItems="flex-start" justifyContent="center" >
                {/* <Grid item sm={12} md={3} lg={3}><Mediafilter setSearchInputValue={setSearchInputValue} setCategoryId={setCategoryId} type={'media'} seachLableName={'Enter Keywords'} /></Grid> */}
                <Grid item sm={12} md={12} lg={12} >
                    <div className="container">
                        <Grid container direction="row" alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                            {eventList.length > 0 ?
                                eventList.map((item, index) => (
                                    <Grid item sm={12} md={6} lg={6}>
                                        <div className="gallery-list">
                                            <div className="p-relative">
                                                <img src={item.imageName} className="gallery-img img-fluid" alt="" />
                                                <div className="gallery-title">
                                                    <p>{item.title}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Grid>
                                )) : (
                                    <Norecordsfound name="Media Gallery Not Found" />
                                )
                            }

                        </Grid>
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
                        ) : (<></>)}
                    </div>
                </Grid>
            </Grid>
        </>

    );
};


export default MediaGallery