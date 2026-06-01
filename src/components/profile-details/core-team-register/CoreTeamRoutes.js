import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Basicinfocoreteam from "./info-page/Basicinfocoreteam";
import Signuplayout from "../../auth-module/signup-details-page/Signuplayout";
import Addresscoreteam from "./info-page/Addresscoreteam";
import Sociallinkscoreteam from "./info-page/Sociallinkscoreteam";
import Documentscoreteam from "./info-page/Documentscoreteam";
import Moreinfocoreteam from "./info-page/Moreinfocoreteam";

const CoreTeamRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/coreteam" element={<Signuplayout />}>
          <Route path="/coreteam" element={<Navigate replace to="/coreteam/basicinfo" />} />
          <Route path="/coreteam/basicinfo" element={<Basicinfocoreteam />} />
          <Route path="/coreteam/address" element={<Addresscoreteam />} />
          <Route path="/coreteam/social-links" element={<Sociallinkscoreteam />} />
          <Route path="/coreteam/documents" element={<Documentscoreteam />} />
          <Route path="/coreteam/moreinfo" element={<Moreinfocoreteam />} />
        </Route>
      </Routes>
    </div>
  );
};

export default CoreTeamRoutes;
