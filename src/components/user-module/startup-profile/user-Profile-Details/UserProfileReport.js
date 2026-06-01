import React, { useContext, useState } from "react";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import DataContext from "../../../../context/DataContext";

const UserProfileReport = () => {
  const { setPageLoading, formData } = useContext(DataContext);
  let email = formData.email;
  useDidMountEffect(() => {
    // getApi();
  }, []);
  const [recommendData, setRecommendData] = useState([]);
  const [recommendDatas, setRecommendDatas] = useState([]);
  const getApi = () => {
    setPageLoading(true)
    apiService(`show/recommendation?email="${email}"`, "", "get")
      .then((res) => {
        setPageLoading(false);
        if (res && res.data) {
          setRecommendData(res.data);
          if (res.data.evaluvator) {
            setRecommendDatas(res.data.evaluvator)
          }
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      {recommendData.length > 0 ? (
        <div className="report-modal">
          <div className="report-modal-full">
            <h6>Report</h6>
            <p>Exclusively accessed by Investors and Core Team Members</p>
          </div>
          {recommendData.map((recommendation, index) => (
            <div className="modal-box" key={index}>
              <div className="report-title">
                <h6>{recommendation.investor}</h6>
                <span>{recommendation.fund}</span>
              </div>
              <div className="remark">
                <div
                  className={
                    recommendation.status === "positive" ? "green" : "red"
                  }
                ></div>
                <span className="ml-2">Remark</span>
              </div>
              <p className="mt-2">{recommendation.remarks}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center w-100">
          <h5 className="mt-4">No Record Found</h5>
          <div>
            <img
              src="/images/blue horizontal.png"
              alt="blue horizontal"
              className="logo_dash img-fluid"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default UserProfileReport;
