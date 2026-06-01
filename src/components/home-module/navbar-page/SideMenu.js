import React, { useContext, useState } from "react";
import Drawer from '@mui/material/Drawer';
import { Link, NavLink } from 'react-router-dom';
import DataContext from '../../../context/DataContext';
import StartupMenu from "./StartupMenu";
import { Box, Dialog, Menu, MenuItem, Tooltip, Typography } from "@mui/material";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import Changepassword from "../../common-pages/Changepassword";
import Language from "../language/Language";
import { MdKeyboardArrowRight } from "react-icons/md";

const SideMenu = () => {
    const [open, setOpen] = useState(false);
    const [anchorElUser, setAnchorElUser] = useState(null);
    const { t, removeItem, checkSessionTimout, setUserProfileId, navigator, setUserProfileParsona, } = useContext(DataContext);
    let loignType;
    let token = localStorage.getItem("jwttoken");
    let logo = localStorage.getItem("logo");
    let name = localStorage.getItem("name");
    let idVal = localStorage.getItem("idValue");
    let lang = localStorage.getItem("lang");
    let continueWith = localStorage.getItem("continueWith");
    useDidMountEffect(() => {
        loignType = localStorage.getItem("type");
        checkSessionTimout();
    }, []);

    useDidMountEffect(() => {
        pageApi();
    }, []);
    const handleProfileType = () => {
        navigator("/profile");
        removeItem();
    };
    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };

    const [isActive, setIsActive] = useState(false);
    const [anchorElStartupMenu, setAnchorElStartupMenu] = useState(null);

    const handleOpenStartupMenu = (event) => {
        setAnchorElStartupMenu(event.currentTarget);  // Set anchor to the clicked element
        setIsActive(!isActive);
        setOpen(false)
    };

    const handleCloseStartupMenu = () => {
        setAnchorElStartupMenu(null);
        setIsActive(false);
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
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    const adminDashboardPage = () => {
        navigator("/admin");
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
        } else {
            navigator("/admin/smartcard/list");
        }
        removeItem();
    };
    const [openPassword, setOpenPassword] = useState(false);
    const handlePasswordOpen = () => {
        setOpenPassword(true);
    };
    const handlePasswordClose = () => {
        setOpenPassword(false);
    };

    const logoutBtn = () => {
        handleCloseUserMenu();
        localStorage.clear();
        localStorage.setItem("lang", lang);
        navigator("/");
    };
    return (
        <div className='sidemenu-sty'>
            <img onClick={toggleDrawer(true)}
                className="c-pointer"
                src="/images/menu_icon.png"
                alt=""
            />
            <Drawer
                className='side-home-menu'
                open={open}
                onClose={toggleDrawer(false)}
                anchor="left"  // Drawer opens from left
            >
                <div>
                    <div className='d-flex align-items-center justify-content-between navbar-menu-items'>
                        <Link to="/" onClick={toggleDrawer(false)}>
                            <img
                                className="img-fluid "
                                src="/images/tamilnadu_new_logo.png"
                                alt=""
                            />
                        </Link>
                        <div>
                            <img src='/images/remove.png' alt='' className='c-pointer' onClick={toggleDrawer(false)} />
                        </div>
                    </div>
                    <div className='mr-4'>
                        <div>
                            {token === null ? (
                                <>
                                    <div className="mobile-only" style={{textAlign:'end'}}>
                                        <img src='/images/remove.png' alt='' className='c-pointer' onClick={toggleDrawer(false)} />
                                    </div>
                                </>
                            ) : (
                                <div className='img-sdemenu'>
                                    <div className="mobile-only">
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
                                    </div>
                                    <div className="mobile-only">
                                        <img src='/images/remove.png' alt='' className='c-pointer' onClick={toggleDrawer(false)} />
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>
                    <div className='menu-div'>

                        <ul className='menu-ui'>

                            <ul className="navbar-nav nav-items m-auto mobile-only">
                                <li>
                                    <div className="d-flex align-items-center justify-content-center">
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
                                            <></>
                                            // <Box sx={{ flexGrow: 0 }}>
                                            //     {/* onClick={handleOpenUserMenu} */}
                                            //     <Tooltip onClick={handleOpenUserMenu}>
                                            //         <img
                                            //             className="user-brandnewlogo"
                                            //             // src={logo ? logo : "/images/user.png"}
                                            //             src={
                                            //                 logo !== "undefined" && logo !== null
                                            //                     ? logo
                                            //                     : "/images/user.png"
                                            //             }
                                            //             alt={name}
                                            //         />

                                            //     </Tooltip>
                                            //     <Menu
                                            //         sx={{ mt: "45px", color: "#000" }}
                                            //         id="menu-appbar"
                                            //         anchorEl={anchorElUser}
                                            //         anchorOrigin={{
                                            //             vertical: "top",
                                            //             horizontal: "right",
                                            //         }}
                                            //         keepMounted
                                            //         transformOrigin={{
                                            //             vertical: "top",
                                            //             horizontal: "right",
                                            //         }}
                                            //         open={Boolean(anchorElUser)}
                                            //         onClose={handleCloseUserMenu}
                                            //     >
                                            //         {loignType === "ADMIN" ? (
                                            //             <MenuItem
                                            //                 onClick={adminDashboardPage}
                                            //                 sx={{ color: "#000" }}
                                            //             >
                                            //                 <Typography
                                            //                     textAlign="center"
                                            //                     sx={{ color: "#000" }}
                                            //                 >
                                            //                     Dashboard
                                            //                 </Typography>
                                            //             </MenuItem>
                                            //         ) : (
                                            //             <>
                                            //                 <MenuItem
                                            //                     onClick={profilePage}
                                            //                     sx={{ color: "#000 " }}
                                            //                 >
                                            //                     <Typography
                                            //                         textAlign="center"
                                            //                         sx={{ color: "#000 " }}
                                            //                     >
                                            //                         Profile
                                            //                     </Typography>
                                            //                 </MenuItem>
                                            //                 {continueWith === "false" && (
                                            //                     <MenuItem
                                            //                         onClick={handlePasswordOpen}
                                            //                         sx={{ color: "#000 " }}
                                            //                     >
                                            //                         <Typography
                                            //                             textAlign="center"
                                            //                             sx={{ color: "#000 " }}
                                            //                         >
                                            //                             Change Password
                                            //                         </Typography>
                                            //                     </MenuItem>
                                            //                 )}
                                            //             </>
                                            //         )}
                                            //         <MenuItem onClick={logoutBtn}>
                                            //             <Typography textAlign="center">Logout</Typography>
                                            //         </MenuItem>
                                            //     </Menu>
                                            // </Box>
                                        )}

                                    </div>
                                </li>
                            </ul>
                            <div className="mobile-only">
                                <Link to="/events/list" ><li className='menu-li'> {t("Navbar.events")}</li></Link>
                                <Link to="/ecosystem-info" ><li className='menu-li'> {t("Navbar.ecosystem")}</li></Link>
                                <Link
                                    className={`menu-li menues ${isActive ? "active" : ""}`}
                                    role="button"
                                    onClick={handleOpenStartupMenu}
                                    style={{ color: isActive ? "blue" : "" }}
                                >
                                    {t("Navbar.startups")}<MdKeyboardArrowRight />
                                </Link>
                            </div>
                            <Link to="/policy-notification" ><li className='menu-li mt-2'>Policies & Notifications</li></Link>
                            <Link to="/public-procurement" ><li className='menu-li'>Public Procurement</li></Link>
                            <Link to="/team" ><li className='menu-li'>Team</li></Link>                           
                            <Link to="/tender" ><li className='menu-li'>Tenders</li></Link>
                            <Link to="/careers" ><li className='menu-li'>Careers</li></Link>
                            <Link to="/internship" ><li className='menu-li'>Internship</li></Link>
                            <Link to="/contactus" ><li className='menu-li'>Contact & Support</li></Link>
                            <Link to="/terms-condition" ><li className='menu-li'>Terms & Conditions</li></Link>
                            <Link to="/privacy-policy" ><li className='menu-li'>Privacy Policy</li></Link>
                            {/* <div className="mobile-only">
                                <Link to={`/${pageData.redirectionPath}`}><li className='menu-li banner-text-gradient2' onClick={()=>removeItem()}>{pageData.pageName}</li></Link>
                            </div> */}
                        </ul>
                        <div className="mobile-only">
                            <Language />
                        </div>
                        <div className='social_div'>
                            <ul className='social_media'>
                                <li>
                                    <Link to={'https://www.facebook.com/TheStartupTN/'} target='_blank'>
                                        <img src='/images/facebook_blue.svg' alt='' className='' />
                                    </Link>
                                </li>
                                <li>
                                    <Link to={'https://www.youtube.com/channel/UCr0du18taGeXH35dZZD4RnQ'} target='_blank'>
                                        <img src='/images/youtube_blue.svg' alt='' className='' />
                                    </Link>
                                </li>
                                <li>
                                    <Link to={'https://www.instagram.com/thestartuptn/'} target='_blank'>
                                        <img src='/images/instagram_blue.svg' alt='' className='' />
                                    </Link>
                                </li>
                                <li>
                                    <Link to={'https://x.com/TheStartupTN'} target='_blank'>
                                        <img src='/images/logo/twitter -white.svg' alt='' className='side-menu-logo' />
                                    </Link>
                                </li>
                                <li>
                                    <Link to={'https://www.linkedin.com/company/thestartuptn/?originalSubdomain=in'} target='_blank'>
                                        <img src='/images/linkedin_blue.svg' alt='' className='' />
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Drawer>

            <Drawer
                anchor="left"
                open={Boolean(anchorElStartupMenu)}
                onClose={handleCloseStartupMenu}
                className="startup-menu-drawer"
                sx={{
                    width: "250px !important",
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: "250px !important",
                        boxSizing: 'border-box',
                    },
                }}
            >
                <div className='ml-auto mr-4'>
                    <img src='/images/remove.png' alt='' className='c-pointer' onClick={handleCloseStartupMenu} />
                </div>
                <StartupMenu handleCloseStartupMenu={handleCloseStartupMenu} sidemenu={"side"} />
            </Drawer>
            <Dialog open={openPassword} maxWidth="md">
                <Changepassword handlePasswordClose={handlePasswordClose} />
            </Dialog>
        </div>
    );
}

export default SideMenu;
