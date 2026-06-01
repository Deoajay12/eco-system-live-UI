import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import DataContext from "../../context/DataContext";

const AdminLayoutsidebar = ({ onClose }) => {
  const { hasPrivilege, navigator } = useContext(DataContext);
  const role = localStorage.getItem("role");
  const handleNavigate = () => {
    navigator("/");
  };
  return (
    <div className="sidebar-div">
      <div onClick={() => handleNavigate()} style={{ cursor: "pointer" }}>
        <img
          src="/images/admin/admin_startup_logo.png"
          className="sidebar-logo"
          alt=""
        />
      </div>
      <div className="rec_div">
        <ul className="rec_ul">
          {/* {hasPrivilege("1") && (  */}
          {/* <li className="rec_li">
              <NavLink to={"/admin/dashboard"} onClick={onClose}>
                <img
                  src="/images/dashboard-img.png"
                  className="side-sml-img mb-2"
                  style={{width:'40px'}}
                  alt=""
                />
                <p className="mb-0">Dashboard</p>
              </NavLink>
            </li> */}
          {/* )}  */}
          {(role === "CHIEF-EXECUTIVE-OFFICER" ||
            role === "SUPER-ADMIN" ||
            role === "SECRETARY" ||
            role === "MINISTER" ||
            role === "CHIEF-MINISTER") && (
            <li className="rec_li">
              <NavLink to={"/admin/dashboard"} onClick={onClose}>
                <img
                  src="/images/dashboard-img.png"
                  className="side-sml-img mb-2"
                  style={{ width: "40px" }}
                  alt=""
                />
                <p className="mb-0">Dashboard</p>
              </NavLink>
            </li>
          )}

          {hasPrivilege("11") && (
            <li className="rec_li">
              <NavLink to={"/admin/department"} onClick={onClose}>
                <img
                  src="/images/admin/Departments.png"
                  className="side-sml-img mb-2 mt-2"
                  alt=""
                />
                <p className="mb-0">Departments</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("16") && (
            <li className="rec_li">
              <NavLink to={"/admin/meeting"} onClick={onClose}>
                <img
                  src="/images/admin/Meetings.png"
                  className="side-sml-img mb-2"
                  alt=""
                />
                <p className="mb-0">Meetings</p>
              </NavLink>
            </li>
          )}

          {(hasPrivilege("34") || hasPrivilege("38")) && (
            <li className="rec_li">
              <NavLink to={"/admin/budget"} onClick={onClose}>
                <img
                  src="/images/admin/Budget.png"
                  className="side-sml-img mb-2"
                  alt=""
                />
                <p className="mb-0">Budget</p>
              </NavLink>
            </li>
          )}

          {hasPrivilege("39") && (
            <li className="rec_li">
              <NavLink to={"/admin/report"} onClick={onClose}>
                <img
                  src="/images/admin/Reports.png"
                  className="side-sml-img mb-2 mt-2"
                  alt=""
                />
                <p className="mb-0">Reports</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("138") && (
            <li className="rec_li">
              <NavLink to={"/admin/homepage"} onClick={onClose}>
                <img
                  src="/images/homepagelogo.png"
                  className="side-sml-img mb-2"
                  alt="Search Engine"
                />
                <p className="mb-0">Home Page</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("51") && (
            <li className="rec_li">
              <NavLink
                to={"/admin/smartcard"}
                onClick={onClose}
                activeClassName="active"
              >
                <img
                  src="/images/icon/smart-card.png"
                  className="side-sml-img mb-2"
                  alt=""
                  style={{ width: "43px" }}
                />
                <p className="mb-0">SmartCard</p>
              </NavLink>
            </li>
          )}

          {hasPrivilege("53") && (
            <li className="rec_li">
              <NavLink
                to={"/admin/servicepartners"}
                onClick={onClose}
                activeClassName="active"
              >
                <img
                  src="/images/icon/service-team.png"
                  className="side-sml-img mb-2"
                  alt=""
                  style={{ width: "40px" }}
                />
                <p className="mb-0">Service Partners</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("21") && (
            <li className="rec_li">
              <NavLink to={"/admin/support"} onClick={onClose}>
                <img
                  src="/images/admin/support.png"
                  className="side-sml-img mb-2 mt-2"
                  alt=""
                />
                <p className="mb-0">Support</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("30") && (
            <li className="rec_li">
              <NavLink to={"/admin/user"} onClick={onClose}>
                <img
                  src="/images/admin/user.png"
                  className="side-sml-img mb-2 mt-2"
                  alt=""
                />
                <p className="mb-0">User</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("124") && (
            <li className="rec_li">
              <NavLink to={"/admin/project"} onClick={onClose}>
                <img
                  src="/images/admin/Group.png"
                  className="side-sml-img mb-3 mt-2"
                  alt=""
                />
                <p className="mb-0">Project</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("127") && (
            <li className="rec_li">
              <NavLink to={"/admin/teams"} onClick={onClose}>
                <img
                  src="/images/admin-logo/group-chat.png"
                  className="side-sml-img mb-1"
                  alt=""
                  activeClassName="active"
                  style={{ width: "41px" }}
                />
                <p className="mb-0">Teams</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("15") && (
            <li className="rec_li">
              <NavLink to={"/admin/event"} onClick={onClose}>
                <img
                  src="/images/admin/event.png"
                  className="side-sml-img mb-2 mt-2"
                  alt=""
                  activeClassName="active"
                />
                <p className="mb-0">Events</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("70") && (
            <li className="rec_li">
              <NavLink
                to={"/admin/import"}
                onClick={onClose}
                activeClassName="active"
              >
                <img
                  src="/images/admin-logo/import_export.png"
                  className="side-sml-img mb-2"
                  alt=""
                  style={{ width: "41px" }}
                />
                <p className="mb-0">Import</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("115") && (
            <li className="rec_li">
              <NavLink
                to={"/admin/events/list"}
                onClick={onClose}
                activeClassName="active"
              >
                <img
                  src="/images/event-calendar.png"
                  className="side-sml-img mb-2"
                  alt="Events & Media"
                  style={{ width: "40px" }}
                />
                <p className="mb-0">Media</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("137") && (
            <li className="rec_li">
              <NavLink
                to={"/admin/page"}
                onClick={onClose}
                activeClassName="active"
              >
                <img
                  src="/images/Fest_module/celebration.png"
                  className="side-sml-img mb-2"
                  alt="Fest"
                  style={{ width: "40px" }}
                />
                <p className="mb-0">Page</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("113") && (
            <li className="rec_li">
              <NavLink
                to={"/admin/tender"}
                onClick={onClose}
                activeClassName="active"
              >
                <img
                  src="/images/admin-logo/tender.png"
                  className="side-sml-img mb-2"
                  alt=""
                  style={{ width: "41px" }}
                />
                <p className="mb-0">Tenders</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("109") && (
            <li className="rec_li mb-3">
              <NavLink
                to={"/admin/popupmanagement"}
                onClick={onClose}
                activeClassName="active"
              >
                <img
                  src="/images/admin-logo/pop-up.png"
                  className="side-sml-img mb-2"
                  alt=""
                  style={{ width: "37px" }}
                />
                <p className="mb-0">Popup</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("101") && (
            <li className="rec_li mb-3">
              <NavLink
                to={"/admin/careers/list"}
                onClick={onClose}
                activeClassName="active"
              >
                <img
                  src="/images/admin-logo/career.png"
                  className="side-sml-img mb-2"
                  alt=""
                  style={{ width: "40px" }}
                />
                <p className="mb-0">Careers</p>
              </NavLink>
            </li>
          )}
          {hasPrivilege("120") && (
            <li className="rec_li">
              <NavLink to={"/admin/searchengine"} onClick={onClose}>
                <img
                  src="/images/admin/search-engine.png"
                  className="side-sml-img mb-2"
                  alt="Search Engine"
                />
                <p className="mb-0">Search Engine</p>
              </NavLink>
            </li>
          )}
          {/* {
                        hasPrivilege("52") && (
                        
                           

                              <li className='rec_li'>
                                <NavLink to={'/admin/servicepartners'} onClick={onClose} activeClassName='active' >
                                    <img src="/images/icon/service-team.png" className='side-sml-img mb-2' alt=''style={{width:"40px"}} />
                                    <p className='mb-0'>Service Partners</p>
                                </NavLink>
                            </li>
                            
                        )
                    }   */}

          {/* <li className='rec_li'>
                    <NavLink to={'/admin/portfolio'} onClick={onClose}>
                        <img src="/images/admin/portfilo.png" className='side-sml-img mb-2' alt='' />
                        <p className='mb-0'>Portfolio</p>
                    </NavLink>
                </li> */}
        </ul>
      </div>
    </div>
  );
};

export default AdminLayoutsidebar;
