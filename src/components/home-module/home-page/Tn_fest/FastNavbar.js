import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Box, Menu, MenuItem, Tooltip, Typography } from "@mui/material";
import DataContext from "../../../../context/DataContext";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";

const FastNavbar = () => {
  const { navigator, setUserProfileId, setUserProfileParsona, removeItem, checkSessionTimout } = useContext(DataContext);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [anchorElAgenda, setAnchorElAgenda] = useState(null);

  let loginType;
  useDidMountEffect(() => {
    loginType = localStorage.getItem('type');
    checkSessionTimout();
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleAgendaMenuOpen = (event) => {
    setAnchorElAgenda(event.currentTarget);
  };

  const handleAgendaMenuClose = () => {
    setAnchorElAgenda(null);
  };

  const logoutBtn = () => {
    handleCloseUserMenu();
    localStorage.clear();
    sessionStorage.clear();
    navigator('/');
  };

  const handleProfileType = () => {
    navigator('/profile');
    removeItem();
  };

  const profilePage = () => {
    setUserProfileId(0);
    setUserProfileParsona('');
    let type = localStorage.getItem('profile');
    let name = localStorage.getItem('type');
    let idVal = localStorage.getItem("idValue");

    if (name === 'STARTUP') {
      navigator(type === 'true' ? '/startup/profile' : '/startups/basicinfo');
    } else if (name === 'ASPIRANT') {
      navigator(type === 'true' ? '/aspirant/profile' : '/aspirants/basicinfo');
    } else if (name === 'MENTOR') {
      navigator(type === 'true' ? '/mentor/profile' : '/mentors/basicinfo');
    } else if (name === 'INNOVATOR') {
      navigator(type === 'true' ? '/innovator/profile' : '/innovators/basicinfo');
    } else if (name === 'INVESTOR') {
      navigator(type === 'true' ? '/investor/profile' : '/investor/basicinfo');
    } else if (name === 'STARTUP-ECO') {
      navigator(type === 'true' ? '/ecosystem/profile' : '/ecosystem/basicinfo');
    } else if (name === 'STARTUPS-SERVPROV') {
      navigator(type === 'true' ? '/service-provider/profile' : '/service-provider/basicinfo');
    } else if (name === 'NA') {
      navigator(`letsstart/${btoa(idVal)}`);
    } else {
      navigator('/admin');
    }

    removeItem();
  };

  const adminDashboardPage = () => {
    navigator('/admin');
    removeItem();
  };

  let logo = localStorage.getItem('logo')
  let name = localStorage.getItem('name')
  let token = localStorage.getItem("jwttoken")
  const dynamicMenuItems = [
    {
      label: 'Agenda',
      route: '/fest/agenda',
      submenu: [
        { label: 'Day 1', route: '/fest/agenda/day1' },
        { label: 'Day 2', route: '/fest/agenda/day2' },
      ],
    },
    {
      label: 'Profile',
      route: '/profile',
      condition: loginType !== 'ADMIN',
    },
    {
      label: 'Dashboard',
      route: '/admin',
      condition: loginType === 'ADMIN',
    },
  ];

  return (
    <>
      <div className={`${isScrolled ? 'aleart-msg set-bg' : 'aleart-msg1 set-bg'}`} >
        {/* <span className="sys_view">You are using a beta version of our website. We are still refining features. If you experience any problems or have suggestions, please contact us at tech@startuptn.in / (+91) 44 22256789 / 155343</span>
        <span className="mob_view">This is a beta version, if you experience any problems please contact us at tech@startuptn.in / (+91) 44 22256789 / 155343</span> */}
      </div>
      <div className={`${isScrolled ? 'scrolled fixed-tops' : 'fixed-top'}`} >
        <div className={token !== null ? 'container' : 'container-fluid margin-css'}>
          <nav className="navbar navbar-expand-lg navbar-light bg-lights nav-pads light-bgs">
            <Link className="navbar-brand nav-log-res1" to="/" onClick={removeItem}>
              <img src="/images/blue horizontal.png" alt="" />
            </Link>

            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <Link to="/" onClick={removeItem}>
                <img className="img-fluid nav-logo-profile" src="/images/blue horizontal.png" alt="" />
              </Link>

              <ul className="navbar-nav ml-auto">
                {dynamicMenuItems.map((item, index) =>
                  item.condition === undefined || item.condition ? (
                    <div key={index} className="nav-align">
                      {item.submenu ? (
                        <li className="nav-item dropdown">
                          <a
                            href="#"
                            className="nav-link dropdown-toggle mr-3"
                            onMouseEnter={handleAgendaMenuOpen}
                            onMouseLeave={handleAgendaMenuClose}
                            style={{ color: '#423c6b' }}
                          >
                            {item.label}
                          </a>
                          <div
                            className={`dropdown-menu${Boolean(anchorElAgenda) ? ' show' : ''}`}
                            onMouseEnter={handleAgendaMenuOpen}
                            onMouseLeave={handleAgendaMenuClose}
                          >
                            {item.submenu.map((subItem, subIndex) => (
                              <Link key={subIndex} className="dropdown-item" to={subItem.route}>{subItem.label}</Link>
                            ))}
                          </div>
                        </li>
                      ) : (
                        <li className="nav-item">
                          <NavLink className="nav-link" to={item.route} onClick={removeItem}>
                            {item.label}
                          </NavLink>
                        </li>
                      )}
                    </div>
                  ) : null
                )}
              </ul>

              <ul className="navbar-nav ml-auto">
                <div className="nav-align">
                  {
                    token === null ? (
                      <>
                        <Link to={'/login'} className="nav-buttons" onClick={removeItem}>Login</Link>
                        <button className="nav-button" onClick={handleProfileType}>Get Started</button>
                      </>
                    ) : (
                      <Box sx={{ flexGrow: 0 }}>
                        <Tooltip onClick={handleOpenUserMenu}>
                          <img
                            className="user-brandnewlogo"
                            src={(logo !== "undefined" && logo !== null) ? logo : "/images/user.png"}
                            alt={name}
                          />
                        </Tooltip>
                        <Menu
                          sx={{ mt: '45px' }}
                          id="menu-appbar"
                          anchorEl={anchorElUser}
                          anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          keepMounted
                          transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          open={Boolean(anchorElUser)}
                          onClose={handleCloseUserMenu}
                        >
                          <MenuItem onClick={logoutBtn}>
                            <Typography textAlign="center" sx={{ color: '#000' }}>Logout</Typography>
                          </MenuItem>
                        </Menu>
                      </Box>
                    )
                  }
                </div>
              </ul>
            </div>
          </nav>
        </div >
      </div >
    </>
  );
};

export default FastNavbar;
