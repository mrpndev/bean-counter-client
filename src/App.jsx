import { useState, useEffect } from 'react'
import './App.css'
import Auth from './components/Auth/Auth'
import Dashboard from './components/Dashboard/Dashboard'

function App() {
	// Lazy state initilization
	let [token, setToken] = useState(() => localStorage.getItem("token"))
	console.log(token)
	// useEffect(() => {
	// 	// Common use but may show login briefly before token initialized
	// 	let storedToken = localStorage.getItem("token")

	// 	if (storedToken) {
	// 		setToken(storedToken)
	// 	}
	// }, [])

	return (
		<>
			{ token ? <Dashboard setToken={setToken} /> : <Auth setToken={setToken} />}
		</>
	)
}

export default App


/* 
	? Browser Storage
	* session
		* page refresh - yes
		* close tab - no
		* browser restart - no
		* shared across same origin tabs - no
		* sent to server - no
		* automatically expires - when session ends
		* search filters, drafts, temp auth tokens, checkout progress, etc.
	* local
		* page refresh - yes
		* close tab - yes
		* browser restart - yes
		* shared across same origin tabs - yes
		* sent to server - no
		* automtically expires - no
		* tokens, light/dark mode, shopping cart, any persistent settings
	* cookies
		* survives everything
		* sent to server - yes
		* tracking (analytics & performance), filters, preferences
*/
