import React from "react";
import { NavLink } from "react-router-dom";

export const SignUp = () => {
    return (
        <main>
            <section className="section-auth">
                <div className="auth-container">
                    <div className="auth-card">
                        <div className="auth-header">
                            <h2>Create an Account</h2>
                            <p>Join HDHUB4k for unlimited streaming</p>
                        </div>
                        <form className="auth-form" onSubmit={(e) => { e.preventDefault(); console.log("Sign up mocked"); }}>
                            <div className="form-group">
                                <label htmlFor="fullname">Full Name</label>
                                <input
                                    type="text"
                                    name="fullname"
                                    id="fullname"
                                    required
                                    placeholder="Enter your full name"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    required
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    id="password"
                                    required
                                    placeholder="Create a password"
                                />
                            </div>
                            <button type="submit" className="btn auth-btn">
                                Sign Up
                            </button>
                        </form>
                        <div className="auth-footer">
                            <p>
                                Already have an account?{" "}
                                <NavLink to="/signin" className="auth-link">
                                    Sign In
                                </NavLink>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};
