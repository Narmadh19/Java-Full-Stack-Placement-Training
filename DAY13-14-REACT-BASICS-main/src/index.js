import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {App}  from './App'; //import app.js here APP->component name,./App->file name

import App1  from './App1'; //import app.js here APP->component name,./App->file name
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />  
    
    {/* importing->app.js rendering component in react dom/vdom */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
