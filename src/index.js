import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Success from './success';
import SpinningWheelPage from './SpinningWheelPage';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Success />} />
        <Route path="/success" element={<Success />} />
        <Route path="/spinning-wheel" element={<SpinningWheelPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
