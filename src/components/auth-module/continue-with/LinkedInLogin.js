import React from 'react'

const LinkedInLogin = () => {
    const callBack = `${process.env.REACT_APP_LOGINCALLBACK}`;
    const handleLogin = () => {
        const clientId = '865drszkyuas84';
        const redirectUri = callBack; // Your redirect URI
        const linkedInAuthUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=profile`;
        window.location.href = linkedInAuthUrl;
    };

    return (
        
        <button className='continue_btn' onClick={handleLogin}>Continue with LinkedIn</button>
    );
};

export default LinkedInLogin