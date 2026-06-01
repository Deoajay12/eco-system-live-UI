import React from 'react'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import SmartCardPage from './smart-card-page/SmartCardPage'
import SupportSmartCardService from './smart-card-page/SupportSmartCardService'
import AboutCompany from './smart-card-page/AboutCompany'
import SmartCardLayout from './SmartCardLayout'
import SmartProfileLayout from './smart-profile-page/SmartProfileLayout'
import SmartProfilePage from './smart-profile-page/smart-card-profile-details/SmartProfilePage'
import SmartProductList from './smart-profile-page/smart-card-product-details/SmartProductList'
import SmartRequestList from './smart-profile-page/smart-card-service-details/SmartRequestList'
import SmartRateReviewPage from './smart-profile-page/smart-card-rate-review-details/SmartRateReviewPage'
import Qrscanner from './Qrscanner'
import JoinuspartrnerLayout from './joinuspartner-page/JoinuspartrnerLayout'
import Joinusorganizationdetails from './joinuspartner-page/Joinusorganizationdetails'
import Joinusproductlist from './joinuspartner-page/Joinusproductlist'
import Joinusproductadd from './joinuspartner-page/Joinusproductadd'
import Joinuspartnerstatus from './joinuspartner-page/Joinuspartnerstatus'
import JoinusEoi from './joinuspartner-page/JoinusEoi'
import SmartThankyou from './smart-profile-page/smart-card-thankyou-page/SmartThankyou'
import Smartaddcart from './smart-profile-page/smart-card-addtoCart-page/Smartaddcart'
import Smartservicereq from './smart-profile-page/smart-card-service-details/Smartservicereq'

const SmartCardRoute = () => {
    return (
        <div>
            <Routes>
                <Route path="/smartcard" element={<SmartCardLayout />}>
                    <Route path="/smartcard" element={<Navigate replace to="/smartcard/home" />} />
                    <Route path="/smartcard/home" element={<SmartCardPage name={'home'} />} />
                    <Route path="/smartcard/service" element={<SupportSmartCardService name={'home'} />} />
                    <Route path="/smartcard/aboutCompany/:id" element={<AboutCompany name={'home'} />} />
                    <Route path="/smartcard/:datas" element={<SmartProfileLayout />}>
                        <Route path="/smartcard/:datas" element={<Navigate replace to="/smartcard/:datas/profile" />} />
                        <Route path="/smartcard/:datas/profile" element={<SmartProfilePage />} />
                        <Route path="/smartcard/:datas/product" element={<SmartProductList />} />
                        <Route path="/smartcard/:datas/service" element={<SmartRequestList />} />
                        <Route path="/smartcard/:datas/rate-review" element={<SmartRateReviewPage />} />
                    </Route>
                    <Route path="/smartcard/joinuspartner/:id" element={<JoinuspartrnerLayout />}>
                        <Route path="/smartcard/joinuspartner/:id" element={<Navigate replace to="/smartcard/joinuspartner/:id/info" />} />
                        <Route path="/smartcard/joinuspartner/:id/info" element={<Joinusorganizationdetails />} />
                        <Route path="/smartcard/joinuspartner/:id/add/:smartcardid" element={<Joinusproductadd path={'addprod'} />} />
                        <Route path="/smartcard/joinuspartner/:id/update/:smartcardid/:productid" element={<Joinusproductadd path={'editprod'} />} />
                        <Route path="/smartcard/joinuspartner/:id/list/:smartcardid" element={<Joinusproductlist />} />
                        <Route path="/smartcard/joinuspartner/:id/eoi/:smartcardid" element={<JoinusEoi />} />
                        <Route path="/smartcard/joinuspartner/:id/status/:smartcardid" element={<Joinuspartnerstatus />} />
                    </Route>

                </Route>
                <Route path="/smartcard/:id/addCart" element={<Smartaddcart />} />
                <Route path="/smartcard/thankyou/:id" element={<SmartThankyou />} />
                <Route path="/smartcard/servicerequest/:id" element={<Smartservicereq />} />
                <Route path="/qrscanner" element={<Qrscanner />} />
            </Routes>
        </div>
    )
}

export default SmartCardRoute