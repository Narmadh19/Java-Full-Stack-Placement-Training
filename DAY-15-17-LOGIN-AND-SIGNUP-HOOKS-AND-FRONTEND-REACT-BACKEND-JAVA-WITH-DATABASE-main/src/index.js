import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
 import App from './App';
import { LoginValidation } from './LoginValidation';
import reportWebVitals from './reportWebVitals';
import Frontfobackendsyl from './Frontendfobackend';
import {LoginHook} from './LoginHook';
import {Onchangeevent} from './Onchangeevent';
import {Signup} from './Signup';
import Logintest from './Logintest';
import {test} from './test';
//import {App} from './App';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
