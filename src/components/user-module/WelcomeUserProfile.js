import React from 'react'
import UndermaintainNavbar from '../common-pages/under-maintenance-page/UndermaintainNavbar';
import { Container, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../home-module/navbar-page/Navbar';

const WelcomeUserProfile = () => {
    const navigator = useNavigate();
    const upApi = () => {
        localStorage.clear()
        sessionStorage.clear()
        navigator('/')
    }
    return (
        <div className="back-color1 pb-5">
            <Navbar />
            <div className="back-layer"></div>
            <div className="back-layer1"></div>
            <div className="under-layer"></div>
            <Grid
                container
                direction="row"
                alignItems="center"
                justifyContent="center"
            >
                <Grid item xs={12}>
                    <Container>

                        <div className="main-title">
                            <div className='text-center'>
                                <img src="/images/UnderConstruction.gif" alt="" className='under-img' />
                            </div>
                            <div className='under-title'>
                                <h5 className="big-title mb-0 mt-2">Coming soon!</h5>
                                {/* <div className="underimg">
                                    <img src={"./images/Vector (1).png"} alt="vector" />
                                </div> */}
                            </div>
                            <div className='under-para mt-4'>
                                <p className='refbtn' onClick={upApi}>Logout</p>
                            </div>
                        </div>
                    </Container>
                </Grid>
            </Grid>
        </div>
    )
}

export default WelcomeUserProfile