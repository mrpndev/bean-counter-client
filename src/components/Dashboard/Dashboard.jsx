import React from "react";

export default function Dashboard({ setToken }) {

	let handleLogout = () => {
		localStorage.removeItem("token")
		setToken(null)
	}
	
	return (
		<>
			<button className="btn btn-danger" onClick={handleLogout}>Logout</button>
			<div className="container mt-4">
				<p>You are authenticated</p>
			</div>
		</>
	);
}
