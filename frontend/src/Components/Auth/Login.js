import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../Navbar';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    // Enable scrolling for auth pages
    useEffect(() => {
        document.body.style.overflow = 'auto';
        return () => {
            document.body.style.overflow = 'hidden';
        };
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            await login(formData);
            navigate('/dashboard');
        } catch (error) {
            setError(error.message);
        }
    };

    const handleGetStarted = () => {
        navigate('/register');
    };

    return (
        <LoginStyled>
            <Navbar onGetStarted={handleGetStarted} />
            <div className="auth-content">
                <div className="login-container">
                    <div className="illustration-section">
                    <div className="illustration">
                        <svg viewBox="0 0 400 300" className="money-illustration">
                            {/* Central laptop/dashboard */}
                            <rect x="120" y="80" width="160" height="100" rx="8" fill="#2c2c2c" stroke="#000" strokeWidth="3"/>
                            <rect x="130" y="90" width="140" height="80" rx="4" fill="#f8f8f8" stroke="#000" strokeWidth="2"/>
                            
                            {/* Dashboard elements */}
                            <circle cx="150" cy="110" r="8" fill="#e0e0e0" stroke="#000" strokeWidth="2"/>
                            <text x="150" y="115" fontSize="8" fill="#000" textAnchor="middle" fontWeight="bold">$</text>
                            
                            <rect x="170" y="105" width="40" height="10" rx="2" fill="#f0f0f0" stroke="#000" strokeWidth="1"/>
                            <text x="190" y="112" fontSize="6" fill="#000" textAnchor="middle">Balance</text>
                            
                            <rect x="220" y="105" width="40" height="10" rx="2" fill="#e8e8e8" stroke="#000" strokeWidth="1"/>
                            <text x="240" y="112" fontSize="6" fill="#000" textAnchor="middle">$25,430</text>
                            
                            {/* Mini chart */}
                            <polyline points="140,130 150,125 160,120 170,115 180,125 190,120 200,110" 
                                     stroke="#000" strokeWidth="2" fill="none"/>
                            
                            {/* Transaction list */}
                            <rect x="140" y="140" width="80" height="4" rx="1" fill="#f0f0f0" stroke="#000" strokeWidth="0.5"/>
                            <rect x="140" y="148" width="60" height="4" rx="1" fill="#e8e8e8" stroke="#000" strokeWidth="0.5"/>
                            <rect x="140" y="156" width="70" height="4" rx="1" fill="#f0f0f0" stroke="#000" strokeWidth="0.5"/>
                            
                            {/* Floating money elements */}
                            <g transform="rotate(-20 60 120)">
                                <rect x="40" y="100" width="50" height="30" rx="4" fill="#f0f0f0" stroke="#000" strokeWidth="2"/>
                                <text x="65" y="118" fontSize="12" fill="#000" textAnchor="middle" fontWeight="bold">$100</text>
                                <circle cx="80" cy="110" r="3" fill="#000"/>
                            </g>
                            
                            <g transform="rotate(15 340 140)">
                                <rect x="320" y="120" width="50" height="30" rx="4" fill="#e8e8e8" stroke="#000" strokeWidth="2"/>
                                <text x="345" y="138" fontSize="12" fill="#000" textAnchor="middle" fontWeight="bold">$250</text>
                                <circle cx="330" cy="130" r="3" fill="#000"/>
                            </g>
                            
                            {/* Digital wallet */}
                            <rect x="80" y="200" width="80" height="50" rx="8" fill="#2c2c2c" stroke="#000" strokeWidth="3"/>
                            <rect x="90" y="210" width="60" height="8" rx="2" fill="#f0f0f0"/>
                            <rect x="90" y="225" width="30" height="6" rx="1" fill="#e0e0e0"/>
                            <rect x="90" y="235" width="40" height="6" rx="1" fill="#e0e0e0"/>
                            <circle cx="140" cy="230" r="8" fill="#f0f0f0" stroke="#000" strokeWidth="1"/>
                            <text x="140" y="235" fontSize="8" fill="#000" textAnchor="middle" fontWeight="bold">💳</text>
                            
                            {/* Mobile payment */}
                            <rect x="240" y="200" width="60" height="80" rx="8" fill="#1a1a1a" stroke="#000" strokeWidth="3"/>
                            <rect x="248" y="210" width="44" height="60" rx="4" fill="#f8f8f8" stroke="#000" strokeWidth="1"/>
                            <circle cx="270" cy="230" r="12" fill="#e0e0e0" stroke="#000" strokeWidth="2"/>
                            <text x="270" y="235" fontSize="10" fill="#000" textAnchor="middle" fontWeight="bold">PAY</text>
                            
                            {/* Coins with motion */}
                            <circle cx="70" cy="160" r="10" fill="#f0f0f0" stroke="#000" strokeWidth="2"/>
                            <text x="70" y="165" fontSize="8" fill="#000" textAnchor="middle" fontWeight="bold">$</text>
                            <path d="M85 155 L100 150 M85 160 L100 155 M85 165 L100 160" stroke="#000" strokeWidth="2"/>
                            
                            <circle cx="330" cy="180" r="8" fill="#e8e8e8" stroke="#000" strokeWidth="2"/>
                            <text x="330" y="184" fontSize="6" fill="#000" textAnchor="middle" fontWeight="bold">¢</text>
                            <path d="M315 175 L300 170 M315 180 L300 175 M315 185 L300 180" stroke="#000" strokeWidth="2"/>
                            
                            {/* Security elements */}
                            <rect x="180" y="40" width="40" height="25" rx="4" fill="#f0f0f0" stroke="#000" strokeWidth="2"/>
                            <circle cx="200" cy="52" r="6" fill="#e0e0e0" stroke="#000" strokeWidth="1"/>
                            <path d="M195 49 L198 52 L205 45" stroke="#000" strokeWidth="2" fill="none"/>
                            <text x="200" y="75" fontSize="8" fill="#000" textAnchor="middle">SECURE</text>
                            
                            {/* Notification indicators */}
                            <circle cx="350" cy="50" r="6" fill="#000"/>
                            <text x="350" y="54" fontSize="8" fill="#fff" textAnchor="middle" fontWeight="bold">!</text>
                            
                            <circle cx="50" cy="60" r="5" fill="#000"/>
                            <text x="50" y="63" fontSize="6" fill="#fff" textAnchor="middle" fontWeight="bold">3</text>
                        </svg>
                    </div>
                    <h3>Welcome Back!</h3>
                    <p>Access your financial dashboard and continue managing your money with confidence and ease.</p>
                </div>
                
                <div className="form-section">
                    <div className="form-container">
                        <h2>Sign In</h2>
                        
                        {error && <div className="error-message">{error}</div>}
                        
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            
                            <div className="input-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            
                            <button type="submit" disabled={loading} className="submit-btn">
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </form>
                        
                        <div className="auth-link">
                            Don't have an account? <Link to="/register">Create Account</Link>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <SimpleFooter>
                <p>&copy; 2026 Aditya Shelke. All rights reserved.</p>
            </SimpleFooter>
        </LoginStyled>
    );
};

const LoginStyled = styled.div`
    min-height: 100vh;
    background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
    display: flex;
    flex-direction: column;
    
    .auth-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 2rem;
        margin-top: 70px; /* Account for fixed navbar */
        
        @media (max-width: 768px) {
            padding: 1rem;
        }
    }
    
    .login-container {
        background: white;
        border-radius: 20px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        max-width: 1000px;
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        min-height: 600px;
        margin: 0 auto;
        
        @media (max-width: 768px) {
            grid-template-columns: 1fr;
            max-width: 400px;
            min-height: auto;
        }
    }
    
    .illustration-section {
        background: white;
        color: #2c2c2c;
        padding: 3rem;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        border-right: 1px solid #f0f0f0;
        
        .illustration {
            margin-bottom: 2rem;
            
            .money-illustration {
                width: 100%;
                max-width: 300px;
                height: auto;
            }
        }
        
        h3 {
            font-size: 2rem;
            margin-bottom: 1rem;
            font-weight: 600;
            color: #2c2c2c;
        }
        
        p {
            font-size: 1.1rem;
            color: #666;
            line-height: 1.6;
        }
        
        @media (max-width: 768px) {
            display: none;
        }
    }
    
    .form-section {
        padding: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        
        @media (max-width: 768px) {
            padding: 2rem 1.5rem;
        }
    }
    
    .form-container {
        width: 100%;
        max-width: 380px;
        
        h2 {
            font-size: 2.2rem;
            margin-bottom: 0.5rem;
            color: #2c2c2c;
            font-weight: 700;
            text-align: center;
        }
        
        .error-message {
            background: #fee;
            color: #c33;
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            text-align: center;
            border: 1px solid #fcc;
            font-size: 0.9rem;
        }
        
        .input-group {
            margin-bottom: 1.5rem;
            
            label {
                display: block;
                margin-bottom: 0.5rem;
                color: #2c2c2c;
                font-weight: 500;
                font-size: 0.9rem;
            }
            
            input {
                width: 100%;
                padding: 1rem;
                border: 2px solid #e0e0e0;
                border-radius: 10px;
                font-size: 1rem;
                transition: all 0.3s ease;
                background: #fafafa;
                
                &:focus {
                    outline: none;
                    border-color: #2c2c2c;
                    background: white;
                    box-shadow: 0 0 0 3px rgba(44, 44, 44, 0.1);
                }
                
                &::placeholder {
                    color: #999;
                }
            }
        }
        
        .submit-btn {
            width: 100%;
            padding: 1rem;
            background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-bottom: 1.5rem;
            
            &:hover:not(:disabled) {
                transform: translateY(-2px);
                box-shadow: 0 10px 20px rgba(44, 44, 44, 0.3);
            }
            
            &:disabled {
                opacity: 0.7;
                cursor: not-allowed;
                transform: none;
            }
        }
        
        .auth-link {
            text-align: center;
            color: #666;
            font-size: 0.9rem;
            
            a {
                color: #2c2c2c;
                text-decoration: none;
                font-weight: 600;
                
                &:hover {
                    text-decoration: underline;
                }
            }
        }
    }
`;

const SimpleFooter = styled.footer`
    background: white;
    padding: 1.5rem 2rem;
    text-align: center;
    border-top: 1px solid #f0f0f0;
    margin-top: auto;
    
    p {
        margin: 0;
        color: #666;
        font-size: 0.9rem;
        font-weight: 500;
    }
`;

export default Login;