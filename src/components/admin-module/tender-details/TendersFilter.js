import React, { useContext, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import DataContext from "../../../context/DataContext";
import { InputBase, styled, Button, ToggleButton, Menu, MenuItem, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import SortIcon from '@mui/icons-material/Sort';

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "24px",
  backgroundColor: "rgb(255 255 255)",
  border: "1px solid #00000017",
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#d9d9d9",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      width: "19ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

const TendersFilter = ({ setSearchInputValue, setPage,  setSortBy, sortBy }) => {
  const { navigator, setStartDate, setEndDate, hasPrivilege } =
    useContext(DataContext);
  const handleTenderAdd = () => {
    navigator("/admin/tender/add");
  };

  const [anchorElUser, setAnchorElUser] = useState(null);
  const handleOpenSortMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleSortBy = (value) => {
    setSortBy(value);
    handleCloseUserMenu();
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  // const handleSearch = (e) => {
  //   setSearchInputValue(e.target.value);
  //   setPage(1)
  // };
  const handleSearch = (e) => {
    const timerId = setTimeout(() => {
      setSearchInputValue(e.target.value);
      setPage(1);
    }, 1500);

    return () => clearTimeout(timerId);
  };

  return (
    <section>
      <div className="double-clr">
        <div className="frt-gry">
          <div className="main-tab-adminpage">
            <NavLink className="report-sup-btn">Tenders</NavLink>
          </div>
          <div>
            {/* {hasPrivilege("62") && ( */}
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                textTransform: "none",
                background: "#0061D4",
                borderRadius: "10px",
              }}
              onClick={handleTenderAdd}
            >
              Create Tender
            </Button>
            {/* )} */}
          </div>
        </div>
        <div className="sec-clrk">
          <div className="sec-filtersk ml-auto">
            <div className="search-div">
              <Search>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder={"Search Tender"}
                  inputProps={{ "aria-label": "search" }}
                  onChange={handleSearch}
                  type="search"
                />
              </Search>
            </div>
            <div>
              <ToggleButton className="toggle-fil" onClick={handleOpenSortMenu}>
                <SortIcon sx={{ color: "#000" }} />
              </ToggleButton>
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
                <MenuItem onClick={() => handleSortBy(true)}>
                  <Typography
                    textAlign="center"
                    sx={{ color: sortBy === true ? "#0061D4" : "" }}
                  >
                    Start Date Ascending
                  </Typography>
                </MenuItem>
                <MenuItem onClick={() => handleSortBy(false)}>
                  <Typography
                    textAlign="center"
                    sx={{ color: sortBy === false ? "#0061D4" : "" }}
                  >
                    Start Date Descending
                  </Typography>
                </MenuItem>
              </Menu>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default TendersFilter;
