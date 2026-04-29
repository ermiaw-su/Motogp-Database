import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MGPTeamSponsorBE from "./components/MGP_teamSponsor-BE-Page/MGP_teamSponsor-BE-Page";
import MGPTeamBE from "./components/MGP_Teams-BE-Page/MGP_Teams-BE-Page";
import MGPRiderBE from "./components/MGP_Riders-BE-Page/MGP_Riders-BE-Page";
import MGPSponsorBE from "./components/MGP_Sponsors-BE-Page/MGP_Sponsors-BE-Page";
import MGPManufacturersBE from './components/MGP_Manufacturer-BE-Page/MGP_Manufacturer-BE-Page';

const App = () => {

  return (
    <Router>
        <Routes>
          {/* Landing Page */}
          <Route
            path="/"
            element={
              <>
                <MGPManufacturersBE/>
                <MGPTeamBE/>
                <MGPRiderBE/>
                <MGPSponsorBE/>
                <MGPTeamSponsorBE/>
              </>
            }
          />
        </Routes>
    </Router>
  );
};

export default App;
