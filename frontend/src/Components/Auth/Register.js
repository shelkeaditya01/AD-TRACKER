import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../Navbar';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    
    const { register, loading } = useAuth();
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
        
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        
        try {
            await register({
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            navigate('/dashboard');
        } catch (error) {
            setError(error.message);
        }
    };

    const handleGetStarted = () => {
        navigate('/register');
    };

    return (
        <RegisterStyled>
            <Navbar onGetStarted={handleGetStarted} />
            <div className="auth-content">
                <div className="register-container">
                    <div className="illustration-section">
                    <div className="illustration">
                        <svg viewBox="0 0 400 300" className="money-illustration">
                            {/* Modern smartphone with banking app */}
                            <rect x="150" y="40" width="100" height="180" rx="15" fill="#2c2c2c" stroke="#000" strokeWidth="3"/>
                            <rect x="160" y="55" width="80" height="150" rx="8" fill="#f8f8f8" stroke="#000" strokeWidth="2"/>
                            
                            {/* App interface elements */}
                            <circle cx="200" cy="70" r="15" fill="#e0e0e0" stroke="#000" strokeWidth="2"/>
                            <text x="200" y="75" fontSize="12" fill="#000" textAnchor="middle" fontWeight="bold">$</text>
                            
                            {/* Balance display */}
                            <rect x="170" y="90" width="60" height="20" rx="4" fill="#f0f0f0" stroke="#000" strokeWidth="1"/>
                            <text x="200" y="103" fontSize="10" fill="#000" textAnchor="middle" fontWeight="bold">$12,450</text>
                            
                            {/* Transaction bars */}
                            <rect x="175" y="120" width="8" height="15" fill="#d0d0d0" stroke="#000" strokeWidth="1"/>
                            <rect x="185" y="115" width="8" height="20" fill="#c0c0c0" stroke="#000" strokeWidth="1"/>
                            <rect x="195" y="110" width="8" height="25" fill="#b0b0b0" stroke="#000" strokeWidth="1"/>
                            <rect x="205" y="105" width="8" height="30" fill="#a0a0a0" stroke="#000" strokeWidth="1"/>
                            <rect x="215" y="125" width="8" height="10" fill="#d0d0d0" stroke="#000" strokeWidth="1"/>
                            
                            {/* Credit cards floating around */}
                            <g transform="rotate(-15 80 120)">
                                <rect x="60" y="110" width="70" height="45" rx="6" fill="#2c2c2c" stroke="#000" strokeWidth="2"/>
                                <rect x="68" y="120" width="54" height="8" rx="2" fill="#f0f0f0"/>
                                <circle cx="115" cy="135" r="6" fill="#f0f0f0" stroke="#000" strokeWidth="1"/>
                                <rect x="68" y="140" width="25" height="4" rx="1" fill="#e0e0e0"/>
                            </g>
                            
                            <g transform="rotate(15 320 140)">
                                <rect x="290" y="125" width="70" height="45" rx="6" fill="#1a1a1a" stroke="#000" strokeWidth="2"/>
                                <rect x="298" y="135" width="54" height="8" rx="2" fill="#f0f0f0"/>
                                <circle cx="345" cy="150" r="6" fill="#f0f0f0" stroke="#000" strokeWidth="1"/>
                                <rect x="298" y="155" width="25" height="4" rx="1" fill="#e0e0e0"/>
                            </g>
                            
                            {/* Coins with motion lines */}
                            <circle cx="80" cy="200" r="12" fill="#f0f0f0" stroke="#000" strokeWidth="2"/>
                            <text x="80" y="206" fontSize="10" fill="#000" textAnchor="middle" fontWeight="bold">$</text>
                            <path d="M95 195 L110 190 M95 200 L110 195 M95 205 L110 200" stroke="#000" strokeWidth="2"/>
                            
                            <circle cx="320" cy="210" r="10" fill="#e0e0e0" stroke="#000" strokeWidth="2"/>
                            <text x="320" y="215" fontSize="8" fill="#000" textAnchor="middle" fontWeight="bold">¢</text>
                            <path d="M305 205 L290 200 M305 210 L290 205 M305 215 L290 210" stroke="#000" strokeWidth="2"/>
                            
                            {/* Investment growth arrow */}
                            <path d="M50 250 Q100 230 150 220 Q200 210 250 200 Q300 190 350 180" 
                                  stroke="#000" strokeWidth="3" fill="none"/>
                            <path d="M340 175 L350 180 L345 190 Z" fill="#000"/>
                            
                            {/* Dollar signs with different sizes */}
                            <text x="120" y="60" fontSize="18" fill="#000" fontWeight="bold" opacity="0.7">$</text>
                            <text x="280" y="80" fontSize="14" fill="#000" fontWeight="bold" opacity="0.6">$</text>
                            <text x="60" y="160" fontSize="16" fill="#000" fontWeight="bold" opacity="0.5">$</text>
                            <text x="340" y="120" fontSize="12" fill="#000" fontWeight="bold" opacity="0.4">$</text>
                            
                            {/* Security shield */}
                            <path d="M30 80 L30 120 Q30 140 50 140 Q70 140 70 120 L70 80 Q50 70 30 80 Z" 
                                  fill="#f0f0f0" stroke="#000" strokeWidth="2"/>
                            <path d="M40 95 L47 102 L60 88" stroke="#000" strokeWidth="3" fill="none"/>
                            
                            {/* Notification bell */}
                            <path d="M350 40 Q360 35 370 40 L370 55 Q375 60 370 65 L350 65 Q345 60 350 55 Z" 
                                  fill="#f0f0f0" stroke="#000" strokeWidth="2"/>
                            <circle cx="365" cy="68" r="3" fill="#000"/>
                        </svg>
                    </div>
                    <h3>Join the Future!</h3>
                    <p>Experience seamless financial management with our modern platform designed for the digital age.</p>
                </div>
                
                <div className="form-section">
                    <div className="form-container">
                        <h2>Create Account</h2>
                        
                        {error && <div className="error-message">{error}</div>}
                        
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            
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
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            
                            <div className="input-group">
                                <label>Confirm Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            
                            <button type="submit" disabled={loading} className="submit-btn">
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </form>
                        
                        <div className="auth-link">
                            Already have an account? <Link to="/login">Sign In</Link>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <SimpleFooter>
                <p>&copy; 2026 Aditya Shelke. All rights reserved.</p>
            </SimpleFooter>
        </RegisterStyled>
    );
};

const RegisterStyled = styled.div`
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
    
    .register-container {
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

export default Register;