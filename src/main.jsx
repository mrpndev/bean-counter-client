import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
	/* 
		strict mode re-renders to detect unintended side effects
		runs extra cleanup, effect, and ref callbacks
	*/
	// <StrictMode>
		<App />
	// </StrictMode>,
)
