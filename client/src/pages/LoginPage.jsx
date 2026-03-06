import React, { Component } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

class LoginPage extends Component {
    static contextType = AuthContext;

    constructor(props) {
        super(props);
        this.state = {
            email: '',
            password: '',
            error: '',
            loading: false,
        };
        this.emailRef = React.createRef();
    }

    componentDidMount() {
        if (this.emailRef.current) {
            this.emailRef.current.focus();
        }
    }

    handleChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    handleSubmit = async (e) => {
        e.preventDefault();
        this.setState({ loading: true, error: '' });

        try {
            const { data } = await axios.post('/api/auth/login', {
                email: this.state.email,
                password: this.state.password,
            });

            this.context.login(data);
        } catch (err) {
            this.setState({
                error: err.response?.data?.message || 'Login failed',
                loading: false,
            });
        }
    };

    render() {
        if (this.context.user) {
            return <Navigate to="/dashboard" replace />;
        }

        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
                <div className="max-w-md w-full bg-gray-800 rounded-xl shadow-2xl border border-gray-700 p-8">
                    <h2 className="text-3xl font-bold text-center text-white mb-6">LegalEase Login</h2>

                    {this.state.error && (
                        <div className="bg-red-900/50 border border-red-500 text-red-200 p-3 rounded mb-4 text-sm font-medium">
                            {this.state.error}
                        </div>
                    )}

                    <form onSubmit={this.handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-gray-300 text-sm font-bold mb-2">Email</label>
                            <input
                                type="email"
                                name="email"
                                ref={this.emailRef}
                                value={this.state.email}
                                onChange={this.handleChange}
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium transition"
                                placeholder="john@example.com"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-300 text-sm font-bold mb-2">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={this.state.password}
                                onChange={this.handleChange}
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium transition"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={this.state.loading}
                            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-500 transition disabled:opacity-50 shadow-lg shadow-blue-600/30"
                        >
                            {this.state.loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                    <div className="mt-6 text-center text-sm text-gray-400 font-medium">
                        Don't have an account? <a href="/register" className="text-blue-400 hover:text-blue-300 hover:underline transition">Register</a>
                    </div>
                </div>
            </div>
        );
    }
}

export default LoginPage;
