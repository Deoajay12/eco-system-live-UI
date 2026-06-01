import { Grid } from '@mui/material'
import React, { useContext, useState } from 'react'
import DataContext from '../../../../context/DataContext';
import cryptodecryptJS from '../../../../hooks/cryptodecryptJS';

const TnfestBookTicket = () => {
  const [activeButton, setActiveButton] = useState('Expo & Conference Pass');

  const handleButtonClick = (buttonName) => {
    setActiveButton(buttonName);
  };
  var token = localStorage.getItem("jwttoken");
  var email = localStorage.getItem("email");
  const { navigator } = useContext(DataContext);


  const handleConference = () => {

    if (token && email) {
      // var conferenceurl = `https://startuptn.getkameleon.com/conference?email=${cryptodecryptJS(email)}`
      var conferenceurl = `https://event.startuptn.in/conference?email=${cryptodecryptJS(email)}`
      localStorage.setItem("conferencePath", conferenceurl)
      window.location.href = conferenceurl;

    } else {
      localStorage.setItem('way', 'Conference')
      const currentPath = window.location.pathname;
      localStorage.setItem('currentPath', currentPath);
      navigator('/login')
    }
  }
  const handleExhibitor = () => {
    if (token && email) {
      // var conferenceurl = `https://startuptn.getkameleon.com/authorize/login?email=${cryptodecryptJS(email)}`
      var conferenceurl = `https://event.startuptn.in/authorize/login?email=${cryptodecryptJS(email)}`
      localStorage.setItem("conferencePath", conferenceurl)
      window.location.href = conferenceurl;

    } else {
      localStorage.setItem('way', 'Exhibitor')
      const currentPath = window.location.pathname;
      localStorage.setItem('currentPath', currentPath);
      navigator('/login');
    }
  }
  return (
    <div className='video-bg1'>
      <Grid container direction="row" alignItems="center" justifyContent="center" spacing={2}>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
          <h2 className='tick-head text-center mb-3'>Book your Ticket</h2>
          <div className='ticket-btns text-center mb-3'>
            <button
              className={`ticket-button ${activeButton === 'Expo & Conference Pass' ? 'active' : ''}`}
              onClick={() => handleButtonClick('Expo & Conference Pass')}
            >
              Expo & Conference Pass
            </button>
            <button
              className={`ticket-button ${activeButton === 'Visitors Ticket' ? 'active' : ''}`}
              onClick={() => handleButtonClick('Visitors Ticket')}
            >
              Visitors Ticket
            </button>
            <button
              className={`ticket-button ${activeButton === 'Exhibitor Ticket' ? 'active' : ''}`}
              onClick={() => handleButtonClick('Exhibitor Ticket')}
            >
              Exhibitor Ticket
            </button>
          </div>

          <div className='ticket-bg text-center'>
            <img src={'/images/Banner/horizontal-ticket-banner.svg'} alt="ticket-img" className='ticket-bgimg' />

            {activeButton === 'Expo & Conference Pass' && (
              <div className='ticket-content'>
                <h2 className='mt-3'>Expo & Conference Pass</h2>
                <p>Expect engaging sessions from thought leaders and industry experts who will share their perspectives on new innovations, startup success stories, and critical developments that are influencing the startup ecosystem.</p>
                <button className="button-effect" onClick={handleConference}>
                  Book Now
                </button>
              </div>
            )}
            {activeButton === 'Visitors Ticket' && (
              <div className='ticket-content'>
                <h2>Visitors Ticket</h2>
                <p>This is your opportunity to stay informed, adapt to evolving technologies, and align your strategies with the cutting-edge advancements that are driving the future of startups.</p>
                <div className='free-text-tiruv'>
                  <h3>Free</h3>
                  <button className="button-effect">
                    Book Now
                  </button>
                </div>
              </div>
            )}
            {activeButton === 'Exhibitor Ticket' && (
              <div className='ticket-content'>
                <h2>Exhibitor Ticket</h2>
                <p>Book seat for stall.</p>
                <button className="button-effect" onClick={handleExhibitor}>
                  Book Now
                </button>
              </div>
            )}
          </div>

        </Grid>
      </Grid>

    </div>
  )
}

export default TnfestBookTicket