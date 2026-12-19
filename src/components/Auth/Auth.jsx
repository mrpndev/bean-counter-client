import React, { useState } from "react";
import "./auth.css";

export default function Auth({ setToken }) {

	let [isLogin, setIsLogin] = useState(false);
	let [fullName, setFullName] = useState("");
	let [email, setEmail] = useState("");
	let [password, setPassword] = useState("");
	let [phone, setPhone] = useState("");
	let [error, setError] = useState(false);
	let [loading, setLoading] = useState(false);

	let toggleAuthMode = () => {
		setIsLogin(current => !current)
		setPassword("")
		setError(false)
	}

	let handleSubmit = async (e) => {
		e.preventDefault()

		setLoading(true)
		setError(false)

		let endpoint = isLogin
			? "api/v1/auth/login"
			: "api/v1/auth/register"

		let body = isLogin
			? { email, password }
			: { fullName, email, phone, password }

		try {
			let res = await fetch(`http://localhost:4000/${endpoint}`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(body)
			})

			let data = await res.json()

			if (!res.ok) {
				throw new Error(data.message || "Authentication failed")
			}

			if (data.token) {
				localStorage.setItem("token", data.token)
				setToken(data.token)
			} else if (!isLogin) {
				setIsLogin(true)
				setPassword("")
			} else {
				throw new Error("No authentication token received")
			}

		} catch(err) {
			console.error(err.message)
			setError(err.message)
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="auth-container">
			<div className="card auth-card shadow-sm">
				<div className="card-body p-4">
					<h2 className="text-center mb-2">
						{isLogin ? "Welcome back" : "Create an account"}
					</h2>

					<p className="text-body-secondary text-center mb-4">
						{isLogin
							? "Enter your credentials to continue."
							: "Enter your information to get started."}
					</p>

					<form onSubmit={handleSubmit}>
						{!isLogin && (
							<div className="mb-3">
								<div className="mb-3">
									<label
										htmlFor="full_name"
										className="form-label"
									>
										Full name
									</label>
									<input
										type="text"
										id="full_name"
										className="form-control"
										name="full_name"
										value={fullName}
										placeholder="John Smith"
										autoComplete="name"
										onChange={e =>
											setFullName(e.target.value)
										}
										required
									/>

									<div className="mb-3"></div>
									<label
										htmlFor="phone"
										className="form-label"
									>
										Phone number
									</label>
									<input
										type="tel"
										name=""
										id="phone_number"
										className="form-control"
										placeholder="(312) 555-0123"
										autoComplete="tel"
										value={phone}
										onChange={e => setPhone(e.target.value)}
									/>
								</div>
							</div>
						)}

						<div className="mb-3">
							<label
								htmlFor="email"
								className="form-label"
							>
								Email address
							</label>
							<input
								type="email"
								name="email"
								id="email"
								className="form-control"
								placeholder="name@example.com"
								autoComplete="email"
								value={email}
								onChange={e => setEmail(e.target.value)}
								required
							/>
						</div>

						<div className="mb-4">
							<label
								htmlFor="password"
								className="form-label"
							>
								Password
							</label>
							<input
								type="password"
								name="password"
								id="password"
								className="form-control"
								placeholder="Enter your password"
								autoComplete={
									isLogin
										? "current-password"
										: "new-password"
								}
								value={password}
								onChange={e => setPassword(e.target.value)}
							/>
						</div>

						{error && (
							<div className="alert alert-danger">{error}</div>
						)}

						<button
							type="submit"
							className="btn btn-primary w-100"
							disabled={loading}
						>
							{loading ? (
								<>
									<span className="spinner-border spinner-border-sm me-2"></span>
								</>
							) : isLogin ? (
								"Sign In"
							) : (
								"Create account"
							)}
						</button>
					</form>

					<hr className="my-4" />

					<div className="d-flex align-items-center justify-content-center">
						<span className="text-body-secondary">
							{isLogin
								? "Don't have an account?"
								: "Already have an account?"}
						</span>

						<button
							type="button"
							className="btn btn-link p-0 ms-2"
							onClick={toggleAuthMode}
							disabled={loading}
						>
							{isLogin ? "Register" : "Sign in"}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
