import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const BASE_URL = "https://ad-tracker-ijnz.onrender.com/api/v1/";

const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN_START':
        case 'REGISTER_START':
            return {
                ...state,
                loading: true,
                error: null
            };
        case 'LOGIN_SUCCESS':
        case 'REGISTER_SUCCESS':
            return {
                ...state,
                user: action.payload.user,
                token: action.payload.token,
                isAuthenticated: true,
                loading: false,
                error: null
            };
        case 'LOGIN_ERROR':
        case 'REGISTER_ERROR':
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                loading: false,
                error: action.payload
            };
        case 'LOGOUT':
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                loading: false,
                error: null
            };
        case 'LOAD_USER':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true,
                loading: false
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, {
        user: null,
        token: localStorage.getItem('token'),
        isAuthenticated: false,
        loading: false,
        error: null
    });

    // Set auth token in axios headers
    useEffect(() => {
        if (state.token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`;
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [state.token]);

    // Load user on app start if token exists
    useEffect(() => {
        if (state.token && !state.user) {
            loadUser();
        }
    }, [state.token]);

    const register = async (userData) => {
        dispatch({ type: 'REGISTER_START' });
        try {
            const response = await axios.post(`${BASE_URL}register`, userData);
            localStorage.setItem('token', response.data.token);
            dispatch({
                type: 'REGISTER_SUCCESS',
                payload: {
                    user: response.data.user,
                    token: response.data.token
                }
            });
            return response.data;
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Registration failed';
            dispatch({
                type: 'REGISTER_ERROR',
                payload: errorMessage
            });
            throw new Error(errorMessage);
        }
    };

    const login = async (userData) => {
        dispatch({ type: 'LOGIN_START' });
        try {
            const response = await axios.post(`${BASE_URL}login`, userData);
            localStorage.setItem('token', response.data.token);
            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: {
                    user: response.data.user,
                    token: response.data.token
                }
            });
            return response.data;
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Login failed';
            dispatch({
                type: 'LOGIN_ERROR',
                payload: errorMessage
            });
            throw new Error(errorMessage);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        dispatch({ type: 'LOGOUT' });
    };

    const loadUser = async () => {
        try {
            const response = await axios.get(`${BASE_URL}me`);
            dispatch({
                type: 'LOAD_USER',
                payload: response.data
            });
        } catch (error) {
            localStorage.removeItem('token');
            dispatch({ type: 'LOGOUT' });
        }
    };

    return (
        <AuthContext.Provider value={{
            ...state,
            register,
            login,
            logout,
            loadUser
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
