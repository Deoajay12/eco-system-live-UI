import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Box,
  Dialog,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import SideMenu from "./SideMenu";
import StartupMenu from "./StartupMenu";
import EnablerMenus from "./EnablerMenus";
import Changepassword from "../../common-pages/Changepassword";
import Language from "../language/Language";
import { IoMdCloseCircle } from "react-icons/io";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const Navbar = ({ path }) => {
  const {
    navigator,
    setUserProfileId,
    setUserProfileParsona,
    removeItem,
    checkSessionTimout,
    checkLang,
    t,
    setPageLoading,
  } = useContext(DataContext);
  useEffect(() => {
    checkLang();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [popupData, setPopupData] = useState([]);
  let continueWith = localStorage.getItem("continueWith");
  let loignType;

  const [openPop, setOpenPop] = useState(false);

  useDidMountEffect(() => {
    if (path === "home") {
      setTimeout(() => {
        setOpenPop(true);
      }, 1000);
    }
  }, []);
  const handlePopClose = () => {
    setOpenPop(false);
  };
  useDidMountEffect(() => {
    loignType = localStorage.getItem("type");
    checkSessionTimout();
    const handleScroll = () => {
      if (window.scrollY > 50) {
        // Adjust the scroll position value as needed
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useDidMountEffect(() => {
    listApi();
    pageApi();
  }, []);

  const listApi = () => {
    setPageLoading(true);
    setPopupData([]);
    apiService("popup/home/list", {}, "unauthpost")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          if (result?.data?.popup) {
            setPopupData(result.data.popup);
          }
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  let logo = localStorage.getItem("logo");
  let name = localStorage.getItem("name");
  let role = localStorage.getItem("role");
  let token = localStorage.getItem("jwttoken");
  let idVal = localStorage.getItem("idValue");

  let lang = localStorage.getItem("lang");
  const logoutBtn = () => {
    handleCloseUserMenu();
    localStorage.clear();
    localStorage.setItem("lang", lang);
    navigator("/");
  };
  const handleProfileType = () => {
    navigator("/profile");
    removeItem();
  };
  const profilePage = () => {
    setUserProfileId(0);
    setUserProfileParsona("");
    let type = localStorage.getItem("profile");
    var name = localStorage.getItem("type");
    if (name === "STARTUP") {
      if (type === "true") {
        navigator("/startup/profile");
      } else {
        navigator("/startups/basicinfo");
      }
    } else if (name === "ASPIRANT") {
      if (type === "true") {
        navigator("/aspirant/profile");
      } else {
        navigator("/aspirants/basicinfo");
      }
    } else if (name === "MENTOR") {
      if (type === "true") {
        navigator("/mentor/profile");
      } else {
        navigator("/mentors/basicinfo");
      }
    } else if (name === "INNOVATOR") {
      if (type === "true") {
        navigator("/innovator/profile");
      } else {
        navigator("/innovators/basicinfo");
      }
    } else if (name === "INVESTOR") {
      if (type === "true") {
        navigator("/investor/profile");
      } else {
        navigator("/investor/basicinfo");
      }
    } else if (name === "STARTUP-ECO") {
      if (type === "true") {
        navigator("/ecosystem/profile");
      } else {
        navigator("/ecosystem/basicinfo");
      }
    } else if (name === "STARTUPS-SERVPROV") {
      if (type === "true") {
        navigator("/service-provider/profile");
      } else {
        navigator("/service-provider/basicinfo");
      }
    } else if (name === "NA") {
      navigator(`letsstart/${btoa(idVal)}`);
    } else if (role === "CHIEF-EXECUTIVE-OFFICER" || role === "SUPER-ADMIN") {
      navigator("/admin/homepage");
    } else if (
      role === "VICE-PRESIDENT" ||
      role === "ASSOCIATE-VICE-PRESIDENT" ||
      role === "PROJECT-LEAD" ||
      role === "PROJECT-ASSOCIATE"
    ) {
      navigator("/admin/support/dashboard");
    } else if (
      role === "SECRETARY" ||
      role === "MINISTER" ||
      role === "CHIEF-MINISTER"
    ) {
      navigator("/admin/project/list");
    }
    // else if (name === "CORE-TEAM") {
    //   navigator("/admin/support/dashboard");
    // } else {
    //   navigator("/admin/smartcard/list");
    // }
    removeItem();
  };
  const adminDashboardPage = () => {
    navigator("/admin");
    removeItem();
  };

  const [isActive, setIsActive] = useState(false);
  const [anchorElStartupMenu, setAnchorElStartupMenu] = React.useState(false);
  const handleOpenStartupMenu = () => {
    setAnchorElStartupMenu(!anchorElStartupMenu);
    setAnchorElEnablersMenu(null);
    setIsActive(!isActive);
    setIsActive2(false);
  };
  const handleCloseStartupMenu = () => {
    setAnchorElStartupMenu(null);
    setIsActive(false);
  };
  const [isActive2, setIsActive2] = useState(false);
  const [anchorElEnablersMenu, setAnchorElEnablersMenu] = React.useState(false);

  const handleCloseEnablersMenu = () => {
    setAnchorElEnablersMenu(null);
    setIsActive2(false);
  };
  const [openPassword, setOpenPassword] = useState(false);
  const handlePasswordOpen = () => {
    setOpenPassword(true);
  };
  const handlePasswordClose = () => {
    setOpenPassword(false);
  };
  const handleHomeRedirect = () => {
    localStorage.removeItem("userpersonaId");
    localStorage.removeItem("userpersona");
  };
  const handleRouteValue = (name) => {
    if (name !== undefined) {
      const fullUrl =
        name.startsWith("http://") || name.startsWith("https://")
          ? name
          : "https://" + name;
      window.open(fullUrl, "_blank");
    }
  };
  const [pageData, setPageData] = useState({});
  const pageApi = () => {
    apiService("page/get", "", "unauthget")
      .then((result) => {
        if (result.data) {
          setPageData(result.data);
          localStorage.setItem(
            "pageRedirectionPath",
            result.data.redirectionPath
          );
          debugger;
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <>
      <div
        className={`${isScrolled ? "aleart-msg set-bg" : "aleart-msg1 set-bg"}`}
      >
        {/* <span className="sys_view">
          You are using a beta version of our website. We are still refining
          features. If you experience any problems or have suggestions, please
          contact us at tech@startuptn.in / (+91) 44 22256789 / 155343
        </span> */}
        {/* <Link to={'/login'} className={`${isScrolled ? 'text-primary' : 'marquee_a'}`}>raise a support ticket.</Link> */}
        {/* <span className="mob_view">
          This is a beta version, if you experience any problems please contact
          us at tech@startuptn.in / (+91) 44 22256789 / 155343
         
        </span> */}
      </div>
      <div className={`${isScrolled ? "scrolled fixed-tops" : "fixed-top"}`}>
        <div
          className={
            token !== null ? "container" : "container-fluid margin-css"
          }
        >
          <nav className="navbar navbar-expand-lg navbar-light bg-lights nav-pads">
            {<SideMenu />}
            <Link
              className="navbar-brand nav-log-res1"
              to="/"
              onClick={() => {
                handleHomeRedirect();
              }}
              aria-label="Go to homepage"
            >
              <img src="/images/blue horizontal.png" alt="StartupTN_Logo" />
            </Link>

            {/* <button
              className="navbar-toggler"
              type="button"
              data-toggle="collapse"
              data-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button> */}

            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <Link
                to="/"
                aria-label="Go to homepage"
                onClick={() => {
                  handleHomeRedirect();
                }}
              >
                <img
                  className="img-fluid nav-logo-profile"
                  src="/images/blue horizontal.png"
                  alt="StartupTN_Logo"
                />
              </Link>

              <ul className="navbar-nav nav-items m-auto">
                {/* <ul className="navbar-nav nav-items m-auto navbar-menu-items"> */}
                {/* Dropdown 1 */}
                <li className="nav-item dropdown mr-1">
                  <Link
                    className={`nav-link menues dropdown-toggle ${
                      isActive ? "active" : ""
                    }`}
                    role="button"
                    onClick={handleOpenStartupMenu}
                    style={{ color: isActive ? "blue" : "" }}
                  >
                    {/* For Startups */}
                    {t("Navbar.startups")}
                  </Link>
                </li>
                <li className="nav-item mr-1">
                  <NavLink
                    className="nav-link menues"
                    to={"/events/list"}
                    onClick={() => removeItem()}
                  >
                    {/* Events & Media */}
                    {t("Navbar.events")}
                  </NavLink>
                </li>
                <li className="nav-item mr-1">
                  <NavLink
                    className="nav-link menues"
                    to={"/ecosystem-info"}
                    onClick={() => removeItem()}
                  >
                    {/* Ecosystem */}
                    {t("Navbar.ecosystem")}
                  </NavLink>
                </li>
                <li className="nav-item mr-1">
                  <NavLink
                    className="nav-link menues"
                    to={"/contactus"}
                    onClick={() => removeItem()}
                  >
                    {/* Contact */}
                    {t("Navbar.contact")}
                  </NavLink>
                </li>
                {/* <li>
                  <Language />
                </li> */}
                <li className="nav-item mr-1">
                  <NavLink
                    className="nav-link menues banner-text-gradient2"
                    to={`/${pageData.redirectionPath}`}
                    onClick={() => removeItem()}
                  >
                    {pageData.pageName}
                  </NavLink>
                </li>
              </ul>

              <ul className="navbar-nav">
                {/* <ul className="navbar-nav nav-items m-auto navbar-menu-items"> */}
                <li>
                  <div className="nav-align">
                    {/* <button className="search-buttons" ><img src="/images/search-icon.png" alt="" className="" /></button> */}
                    {token === null ? (
                      <>
                        <Link
                          to={"/login"}
                          className="nav-buttons"
                          onClick={() => removeItem()}
                        >
                          {t("Navbar.login")}
                        </Link>
                        <button
                          className="nav-button"
                          onClick={handleProfileType}
                        >
                          {t("Navbar.getstarted")}
                        </button>
                      </>
                    ) : (
                      <Box sx={{ flexGrow: 0 }}>
                        {/* onClick={handleOpenUserMenu} */}
                        <Tooltip onClick={handleOpenUserMenu}>
                          <img
                            className="user-brandnewlogo"
                            // src={logo ? logo : "/images/user.png"}
                            src={
                              logo !== "undefined" && logo !== null
                                ? logo
                                : "/images/user.png"
                            }
                            alt={name}
                          />
                          {/* <IconButton sx={{ p: 0 }}>
                            <Avatar alt={startupName} src={logo} />
                          </IconButton> */}
                        </Tooltip>
                        <Menu
                          sx={{ mt: "45px", color: "#000" }}
                          id="menu-appbar"
                          anchorEl={anchorElUser}
                          anchorOrigin={{
                            vertical: "top",
                            horizontal: "right",
                          }}
                          keepMounted
                          transformOrigin={{
                            vertical: "top",
                            horizontal: "right",
                          }}
                          open={Boolean(anchorElUser)}
                          onClose={handleCloseUserMenu}
                        >
                          {loignType === "ADMIN" ? (
                            <MenuItem
                              onClick={adminDashboardPage}
                              sx={{ color: "#000" }}
                            >
                              <Typography
                                textAlign="center"
                                sx={{ color: "#000" }}
                              >
                                Dashboard
                              </Typography>
                            </MenuItem>
                          ) : (
                            <>
                              <MenuItem
                                onClick={profilePage}
                                sx={{ color: "#000 " }}
                              >
                                <Typography
                                  textAlign="center"
                                  sx={{ color: "#000 " }}
                                >
                                  Profile
                                </Typography>
                              </MenuItem>
                              {continueWith === "false" && (
                                <MenuItem
                                  onClick={handlePasswordOpen}
                                  sx={{ color: "#000 " }}
                                >
                                  <Typography
                                    textAlign="center"
                                    sx={{ color: "#000 " }}
                                  >
                                    Change Password
                                  </Typography>
                                </MenuItem>
                              )}
                            </>
                          )}
                          <MenuItem onClick={logoutBtn}>
                            <Typography textAlign="center">Logout</Typography>
                          </MenuItem>
                        </Menu>
                      </Box>
                    )}
                    <Language />
                  </div>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
      <Menu
        sx={{ zIndex: "999" }}
        className="set_menu_nav"
        anchorEl={anchorElStartupMenu}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        open={Boolean(anchorElStartupMenu)}
        onClose={handleCloseStartupMenu}
      >
        <StartupMenu handleCloseStartupMenu={handleCloseStartupMenu} />
      </Menu>
      <Menu
        sx={{ zIndex: "999" }}
        className="set_menu_nav"
        anchorEl={anchorElEnablersMenu}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        open={Boolean(anchorElEnablersMenu)}
        onClose={handleCloseEnablersMenu}
      >
        <EnablerMenus handleCloseEnablersMenu={handleCloseEnablersMenu} />
      </Menu>

      <Dialog open={openPassword} maxWidth="md">
        <Changepassword handlePasswordClose={handlePasswordClose} />
      </Dialog>
      {openPop && popupData && popupData.length > 0 && (
        <div className="popup-container">
          <div className="popup-content">
            <div className="close-btn" onClick={handlePopClose}>
              <IoMdCloseCircle size={30} style={{ color: "red" }} />
            </div>
            <Swiper
              spaceBetween={10}
              slidesPerView={1}
              loop
              autoplay={{ delay: 1000, disableOnInteraction: false }}
              modules={[Autoplay]}
            >
              {popupData.map((list, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={list.imageName}
                    alt="TANSEED 7.0"
                    onClick={() => handleRouteValue(list.redirectLink)}
                    className="popup-image"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
