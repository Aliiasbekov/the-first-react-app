import { createRoot } from 'react-dom/client'
import './index.css'
import {StrictMode} from "react";
import App from "./App.jsx";

const divElement = document.getElementById('root')


createRoot(divElement).render(
    <StrictMode>
        <App/>
    </StrictMode>
)
