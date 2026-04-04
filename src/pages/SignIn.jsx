import React from "react";
import { NavLink } from "react-router-dom";

export const SignIn = () => {
    return (
        <main>
            <section className="section-auth">
                <div className="auth-container">
                    <div className="auth-card">
                        <div className="auth-header">
                            <h2>Welcome Back</h2>
                            <p>Sign in to continue to HDHUB4k</p>
                        </div>
                        <form className="auth-form" onSubmit={(e) => { e.preventDefault(); console.log("Sign in mocked"); }}>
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
                                    placeholder="Enter your password"
                                />
                            </div>
                            <button type="submit" className="btn auth-btn">
                                Sign In
                            </button>
                        </form>
                        <div className="auth-footer">
                            <p>
                                Don't have an account?{" "}
                                <NavLink to="/signup" className="auth-link">
                                    Sign Up
                                </NavLink>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};
