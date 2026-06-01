import React, { useContext, useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link } from "react-router-dom";
import ApplicationSteeper from "./ApplicationSteeper";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";
import DataContext from "../../../../context/DataContext";

const ApplicationStatus = ({ handleappstatusClose }) => {
  const { setPageLoading, formData } = useContext(DataContext);
  let email = formData.email;
  const handleRedirect = (name) => {
    if (name !== undefined) {
      const fullUrl = name.startsWith('http://') || name.startsWith('https://') ? name : 'https://' + name;
      window.open(fullUrl, '_blank');
    }
  }
  useDidMountEffect(() => {
    // getApi();
  }, []);
  const [appstatus, setAppstatus] = useState([]);
  const getApi = () => {
    setPageLoading(true)
    apiService(`track/application?email="${email}"`, "", "get")
      .then((res) => {
        setPageLoading(false);
        if (res && res.data) {
          setAppstatus(res.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div>
      <div className="app-status-dialog">
        <span
          style={{ color: "#2260FF", cursor: "pointer" }}
          onClick={handleappstatusClose}
        >
          <ArrowBackIcon /> Back
        </span>
      </div>

      {appstatus.length > 0 ? (
        <>
          <div className="text-center">
            <h6 className="tit-dial">Application Status</h6>
          </div>
          {appstatus &&
            appstatus.map((item, i) => (
              <div className="appl-dia-blu-box mt-5">
                <div className="contets-appl">
                  <div className="status-hed">
                    <h6>{item.project}</h6>
                    <p className="applied-date-tit">
                      Applied:<span className="apply-date">{item.applied}</span>
                    </p>
                  </div>
                  <div>
                    <button className="app-sta-btns">{item.status}</button>
                    <p className="sup-his-tick m-0">
                      <span
                        className="appl-link c-pointer"
                        onClick={() => handleRedirect(item.redirect)}
                      >{`View Application >`}</span>
                    </p>
                  </div>
                </div>
                {/* <div className='steeprs my-4'>
                    <ApplicationSteeper/>
                </div>
                <div className="appl-dia-summ mt-4">
                    <div>
                        <p className="sup-his-tick m-0">
                            <span className='appl-link'>View Summary <span><MdKeyboardArrowDown /></span></span>
                        </p>
                    </div>
                    <div className="d-flex">
                        <Link to="#">
                            <p className="sup-his-tick m-0">
                                <img src={'/images/historypage/Group 1707479650.png'} alt="Support icon" className="Suppo-icon mr-2" />
                                <span className='suppo-link1'>Raise support ticket</span>
                            </p>
                        </Link>
                    </div>
                </div> */}
              </div>
            ))}
        </>
      ) : (
        <>
          <div className="text-center w-100">
            <div>
              <img
                src="/images/blue horizontal.png"
                alt="blue horizontal.png"
                className="logo_dash img-fluid"
              />
            </div>
            <h5 className="mt-4">No Data Found</h5>
            {/* <div className='mt-5'>
                    <h3 className='title_p opa'>
                        StartupTN 3.0
                    </h3>
                </div> */}
          </div>
        </>
      )}
    </div>
  );
};

export default ApplicationStatus;
