import React, { useContext, useState } from "react";
import { Pagination, Stack } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";

const DepartmentList = () => {
  const { navigator, setPageLoading, hasPrivilege } = useContext(DataContext);
  const [page, setPage] = useState(1);
  useDidMountEffect(() => {
    listApi()
  }, [page])

  const [totalPage, setTotalPage] = useState(1);
  const [meetingList, setMeetingList] = useState([]);

  const listApi = () => {
    setPageLoading(true)
    var data = {
      listSize: 10,
      pageNumber: page,
    };
    apiService("department/list", data, "post")
      .then((result) => {
        setPageLoading(false)
        if (result && result.data) {
          setTotalPage(result.data.totalPages);
          if (result.data.department) {
            setMeetingList(result.data.department);
          }

        }
      })
      .catch((err) => {
      });
  };

  const handleChange = (event, value) => {
    setPage(value);
  };
  const handleAddDepatment = () => {
    navigator("admin/department/add");
  };

  const handleDetailsView = (id) => {
    navigator(`/admin/department/${btoa(id)}`);
  };
  return (
    <div className="department-add-crd mt-3">
      <div className="depCrd-title mb-3">
        <div className="text-dep">
          <h6>Departments</h6>
          <span>See your department information</span>
        </div>
        <div className="dep-add-act">
          {
            hasPrivilege("12") && (
              <button
                className="dep-add-act-btn mr-5"
                onClick={() => handleAddDepatment()}
              >
                Add Department
              </button>
            )
          }
        </div>
      </div>
      <div className="added-card">
        <div className="">
          {meetingList.length > 0 ? (
            <div className="card_row">
              {
                meetingList.map((item, i) => (
                  <div className="card_sec">
                    <Card className="card-comp-adm" key={i}>
                      <div className="imag-border">
                        <img
                          className="comp-logo"
                          src={item.logoName ? item.logoName : '/images/racket-img.png'}
                          alt="company-logo"
                        />
                      </div>
                      <CardContent>
                        <p className="admcrd-para-color">{item.name}</p>
                      </CardContent>
                      <div className="text-center">
                        <button
                          className="depart-view-btn"
                          onClick={() => handleDetailsView(item.id)}
                        >
                          View Details
                        </button>
                      </div>
                    </Card>
                  </div>
                ))
              }
            </div>
          ) : (
            <div className='text-center nodatacss_admin'>
              <h5 className='mb-4'>No Records found</h5>
              <div>
                <img src="/images/blue horizontal.png" alt="blue horizontal.png" className='logo_dash img-fluid' />
              </div>
              {/* <div className='mt-5'>
                <h3 className='title_p opa'>
                  StartupTN 3.0
                </h3>
              </div> */}
            </div>
          )
          }
          {
            meetingList.length > 0 && totalPage > 1 && (
              <div className="event-pagination">
                <Stack spacing={2}>
                  <Pagination
                    count={totalPage}
                    page={page}
                    onChange={handleChange}
                  />
                </Stack>
              </div>
            )
          }
        </div>

      </div>
    </div >
  );
};

export default DepartmentList;
