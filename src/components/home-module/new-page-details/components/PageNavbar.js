import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Box, Menu, MenuItem, Tooltip, Typography } from "@mui/material";
import DataContext from "../../../../context/DataContext";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import { getApiResponse } from "../../../../utils/helper";
import apiService from "../../../../api/apiService";

const PageNavbar = ({ path }) => {
  const { navigator, removeItem, checkSessionTimout } = useContext(DataContext);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [anchorElAgenda, setAnchorElAgenda] = useState(null);
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);

  const pageRedirectionPath = localStorage.getItem("pageRedirectionPath");
  let loginType;
  useDidMountEffect(() => {
    loginType = localStorage.getItem("type");
    checkSessionTimout();
    const handleScroll = () => {
      if (window.scrollY > 50) {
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

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  // const handleAgendaMenuOpen = (event) => {
  //   setAnchorElAgenda(event.currentTarget);
  // };

  // const handleAgendaMenuClose = () => {
  //   setAnchorElAgenda(null);
  // };
  const handleAgendaMenuOpen = (index) => {
    setOpenDropdownIndex(index);
  };

  const handleAgendaMenuClose = () => {
    setOpenDropdownIndex(null);
  };

  const logoutBtn = () => {
    handleCloseUserMenu();
    localStorage.clear();
    sessionStorage.clear();
    navigator("/");
  };

  const handleProfileType = () => {
    navigator("/profile");
    removeItem();
  };

  let logo = localStorage.getItem("logo");
  let name = localStorage.getItem("name");
  let token = localStorage.getItem("jwttoken");
  //   const dynamicMenuItems = [
  //     {
  //       label: "Agenda",
  //       route: "/fest/agenda",
  //       submenu: [
  //         { label: "Day 1", route: "/fest/agenda/day1" },
  //         { label: "Day 2", route: "/fest/agenda/day2" },
  //       ],
  //     },
  //     {
  //       label: "Profile",
  //       route: "/profile",
  //       condition: loginType !== "ADMIN",
  //     },
  //     {
  //       label: "Dashboard",
  //       route: "/admin",
  //       condition: loginType === "ADMIN",
  //     },
  //   ];
  const [formData, setFormData] = useState([]);
  useEffect(() => {
    getApi();
  }, []);
  const getApi = () => {
    apiService("page/get", "", "get")
      .then((result) => {
        if (result.data) {
          const data = getApiResponse(result.data);
          setFormData(data.navbarData.menus);
        }
      })
      .catch((err) => console.error(err));
  };
  return (
    <>
      {path !== "admin" && (
        <div
          className={`${
            isScrolled ? "aleart-msg set-bg" : "aleart-msg1 set-bg"
          }`}
        >
          <span className="sys_view">
            You are using a beta version of our website. We are still refining
            features. If you experience any problems or have suggestions, please
            contact us at tech@startuptn.in / (+91) 44 22256789 / 155343
          </span>
          <span className="mob_view">
            This is a beta version, if you experience any problems please
            contact us at tech@startuptn.in / (+91) 44 22256789 / 155343
          </span>
        </div>
      )}

      <div
        className={
          path !== "admin"
            ? `${isScrolled ? "scrolled fixed-tops" : "fixed-top"}`
            : "admin-nav"
        }
      >
        <div
          className={
            token !== null ? "container" : "container-fluid margin-css"
          }
        >
          <nav className="navbar navbar-expand-lg navbar-light bg-lights nav-pads light-bgs">
            <Link
              className="navbar-brand nav-log-res1"
              to="/"
              onClick={removeItem}
            >
              <img src="/images/blue horizontal.png" alt="" />
            </Link>

            <button
              className="navbar-toggler"
              type="button"
              data-toggle="collapse"
              data-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <Link to="/" onClick={removeItem}>
                <img
                  className="img-fluid nav-logo-profile"
                  src="/images/blue horizontal.png"
                  alt=""
                />
              </Link>

              <ul className="navbar-nav ml-auto">
                <div className="nav-align">
                  <li className="nav-item">
                    <NavLink
                      className="nav-link"
                      to={path !== "admin" && `/${pageRedirectionPath}`}
                      onClick={removeItem}
                    >
                      Home
                    </NavLink>
                  </li>
                  {/* {formData &&
                    formData.length > 0 &&
                    formData.map(
                      (item, index) => (
                        //   item.condition === undefined || item.condition ? (
                        <>
                          {item.submenus.length > 0 ? (
                            <li className="nav-item dropdown" key={index}>
                              <a
                                href="#"
                                className="nav-link dropdown-toggle mr-3"
                                onMouseEnter={handleAgendaMenuOpen}
                                onMouseLeave={handleAgendaMenuClose}
                                style={{ color: "#423c6b" }}
                              >
                                {item.name}
                              </a>
                              <div
                                className={`dropdown-menu${
                                  Boolean(anchorElAgenda) ? " show" : ""
                                }`}
                                onMouseEnter={handleAgendaMenuOpen}
                                onMouseLeave={handleAgendaMenuClose}
                              >
                                {item.submenus.map((subItem, subIndex) => (
                                  <Link
                                    key={subIndex}
                                    className="dropdown-item"
                                    to={
                                      path !== "admin" &&
                                      `/${pageRedirectionPath}/menu/${subItem.redirectLink}`
                                    }
                                  >
                                    {subItem.name}
                                  </Link>
                                ))}
                              </div>
                            </li>
                          ) : (
                            <li className="nav-item" key={index}>
                              <NavLink
                                className="nav-link"
                                to={path !== "admin" && item.redirectLink}
                                onClick={removeItem}
                              >
                                {item.name}
                              </NavLink>
                            </li>
                          )}
                        </>
                      )
                      //   ) : null
                    )} */}
                  {formData.map((item, index) => (
                    <React.Fragment key={index}>
                      {item.submenus.length > 0 ? (
                        <li
                          className="nav-item dropdown"
                          onMouseEnter={() => handleAgendaMenuOpen(index)}
                          onMouseLeave={handleAgendaMenuClose}
                        >
                          <a
                            href="#"
                            className="nav-link dropdown-toggle mr-3"
                            style={{ color: "#423c6b" }}
                          >
                            {item.name}
                          </a>
                          <div
                            className={`dropdown-menu${
                              openDropdownIndex === index ? " show" : ""
                            }`}
                          >
                            {item.submenus.map((subItem, subIndex) => (
                              <Link
                                key={subIndex}
                                className="dropdown-item"
                                to={
                                  path !== "admin" &&
                                  `/${pageRedirectionPath}/menu/${subItem.redirectLink}`
                                }
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        </li>
                      ) : (
                        <li className="nav-item" key={index}>
                          <NavLink
                            className="nav-link"
                            to={path !== "admin" && item.redirectLink}
                            onClick={removeItem}
                          >
                            {item.name}
                          </NavLink>
                        </li>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </ul>
              {path !== "admin" ? (
                <ul className="navbar-nav ml-auto">
                  <div className="nav-align">
                    {token === null ? (
                      <>
                        <Link
                          to={"/login"}
                          className="nav-buttons"
                          onClick={removeItem}
                        >
                          Login
                        </Link>
                        <button
                          className="nav-button"
                          onClick={handleProfileType}
                        >
                          Get Started
                        </button>
                      </>
                    ) : (
                      <Box sx={{ flexGrow: 0 }}>
                        <Tooltip onClick={handleOpenUserMenu}>
                          <img
                            className="user-brandnewlogo"
                            src={
                              logo !== "undefined" && logo !== null
                                ? logo
                                : "/images/user.png"
                            }
                            alt={name}
                          />
                        </Tooltip>
                        <Menu
                          sx={{ mt: "45px" }}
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
                          <MenuItem onClick={logoutBtn}>
                            <Typography
                              textAlign="center"
                              sx={{ color: "#000" }}
                            >
                              Logout
                            </Typography>
                          </MenuItem>
                        </Menu>
                      </Box>
                    )}
                  </div>
                </ul>
              ) : (
                <ul className="navbar-nav ml-auto">
                  <div className="nav-align">
                    <Link className="nav-buttons">Login</Link>
                    <button className="nav-button">Get Started</button>
                  </div>
                </ul>
              )}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default PageNavbar;
