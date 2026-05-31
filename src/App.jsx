import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './compontents/Navbar';
import Home from './compontents/Home';
import About from './compontents/About';
import TicketBooking from './compontents/TicketBooking';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/ticket" element={<TicketBooking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
