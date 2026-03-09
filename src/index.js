import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App';
import Signin from './Component/signin';
import Contact from './login';
import CourseDetails from './Component/CourseDetails';
import reportWebVitals from './reportWebVitals';
import Services from './services'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/login" element={<Contact />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/CourseDetails" element={<CourseDetails />} />
        <Route path="/services" element={<Services/>}/>
      </Routes>
    </Router>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more about https://bit.ly/CRA-vitals
reportWebVitals();

