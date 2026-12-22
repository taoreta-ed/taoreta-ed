// Sistema de diseño Misty: variables --misty-*, tipografías y Web Components.
import '@misty-ds/tokens/css';
import '@misty-ds/tokens/fonts';
import '@misty-ds/web';
import '@misty-ds/web/backdrop';

import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
