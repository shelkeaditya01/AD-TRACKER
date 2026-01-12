# 💰 EASY-WALLET - Personal Expense Tracker

A full-stack web application for tracking personal expenses and income with beautiful data visualization and comprehensive financial management features.

![EASY-WALLET](https://img.shields.io/badge/EASY--WALLET-Personal%20Finance-blue)
![React](https://img.shields.io/badge/React-19.2.3-blue)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)

## 🚀 Live Demo

- **Frontend**: [Deployed on Netlify/Vercel]
- **Backend API**: [Deployed on Heroku/Railway]

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### 🎯 Core Functionality
- **User Authentication**: Secure login/register with JWT tokens
- **Expense Tracking**: Add, edit, delete, and categorize expenses
- **Income Management**: Track multiple income sources
- **Dashboard Analytics**: Visual charts and spending insights
- **Category Management**: Custom expense categories
- **Date Filtering**: Filter transactions by date ranges

### 🎨 User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Real-time Updates**: Instant data synchronization
- **Data Visualization**: Interactive charts using Chart.js
- **Landing Page**: Professional marketing site with pricing tiers

### 🔒 Security & Performance
- **JWT Authentication**: Secure token-based authentication
- **Password Encryption**: Bcrypt hashing for user passwords
- **CORS Protection**: Cross-origin resource sharing configuration
- **Input Validation**: Client and server-side validation
- **Error Handling**: Comprehensive error management

## 🛠 Tech Stack

### Frontend
- **React 19.2.3** - Modern React with latest features
- **React Router DOM 7.12.0** - Client-side routing
- **Styled Components 6.1.19** - CSS-in-JS styling
- **Chart.js 4.5.1** - Data visualization
- **React Chart.js 2** - React wrapper for Chart.js
- **Axios 1.13.2** - HTTP client for API calls
- **React DatePicker** - Date selection component
- **Moment.js** - Date manipulation and formatting

### Backend
- **Node.js** - JavaScript runtime
- **Express.js 5.2.1** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose 9.1.1** - MongoDB object modeling
- **JWT (jsonwebtoken 9.0.3)** - Authentication tokens
- **Bcrypt.js 3.0.3** - Password hashing
- **CORS 2.8.5** - Cross-origin resource sharing
- **Dotenv 17.2.3** - Environment variable management
- **Nodemon 3.1.11** - Development server auto-restart

### Development Tools
- **Create React App** - React application boilerplate
- **ESLint** - Code linting
- **Testing Library** - React component testing
- **Git** - Version control

## 📁 Project Structure

```
EASY-WALLET/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   │   ├── images/          # Cartoon illustrations for features
│   │   └── icons/           # App icons and favicons
│   ├── src/
│   │   ├── Components/      # React components
│   │   │   ├── Auth/        # Login/Register components
│   │   │   ├── Dashboard/   # Main dashboard
│   │   │   ├── Expenses/    # Expense management
│   │   │   ├── Income/      # Income management
│   │   │   ├── LandingPage/ # Marketing landing page
│   │   │   ├── Navbar/      # Navigation components
│   │   │   ├── Chart/       # Data visualization
│   │   │   ├── About/       # About section
│   │   │   ├── Pricing/     # Pricing plans
│   │   │   ├── Contact/     # Contact form
│   │   │   └── Footer/      # Footer component
│   │   ├── context/         # React Context (Global State)
│   │   ├── styles/          # Global styles and layouts
│   │   └── utils/           # Utility functions
│   └── package.json         # Frontend dependencies
│
├── backend/                 # Node.js backend API
│   ├── Controllers/         # Route controllers
│   │   ├── auth.js         # Authentication logic
│   │   ├── expense.js      # Expense CRUD operations
│   │   └── income.js       # Income CRUD operations
│   ├── Models/             # Mongoose schemas
│   │   ├── UserModel.js    # User data model
│   │   ├── ExpenseModel.js # Expense data model
│   │   └── IncomeModel.js  # Income data model
│   ├── Routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   └── transactions.js # Transaction routes
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # JWT verification
│   ├── db/                 # Database configuration
│   │   └── db.js           # MongoDB connection
│   ├── .env                # Environment variables
│   └── package.json        # Backend dependencies
│
└── README.md               # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/easy-wallet.git
cd easy-wallet
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
touch .env
```

Add the following environment variables to `.env`:
```env
MONGO_CONN=mongodb://localhost:27017/easywallet
# OR for MongoDB Atlas:
# MONGO_CONN=mongodb+srv://username:password@cluster.mongodb.net/easywallet

JWT_SECRET=your_jwt_secret_key_here
PORT=8080
```

Start the backend server:
```bash
npm start
```
Backend will run on `http://localhost:8080`

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```
Frontend will run on `http://localhost:3000`

### 4. Database Setup
The application will automatically create the necessary collections in MongoDB when you start adding data.

## 🔗 API Endpoints

### Authentication
- `POST /api/v1/register` - User registration
- `POST /api/v1/login` - User login

### Expenses
- `GET /api/v1/get-expenses` - Get all expenses
- `POST /api/v1/add-expense` - Add new expense
- `DELETE /api/v1/delete-expense/:id` - Delete expense

### Income
- `GET /api/v1/get-incomes` - Get all income
- `POST /api/v1/add-income` - Add new income
- `DELETE /api/v1/delete-income/:id` - Delete income

## 🎨 Key Components

### Landing Page Features
- **Hero Section**: Compelling introduction with call-to-action
- **Features Showcase**: Visual presentation of app capabilities
- **About Section**: Company information and statistics
- **Pricing Plans**: Three-tier pricing structure
- **Contact Form**: User inquiry and support
- **Responsive Footer**: Links and social media integration

### Dashboard Features
- **Financial Overview**: Total income, expenses, and balance
- **Interactive Charts**: Pie charts and line graphs for spending analysis
- **Recent Transactions**: Latest income and expense entries
- **Quick Actions**: Fast expense/income entry forms
- **Category Breakdown**: Spending by category visualization

## 🔧 Development Features

### State Management
- **React Context**: Global state management for user data and transactions
- **Authentication Context**: User authentication state management

### Styling Approach
- **Styled Components**: Component-scoped CSS with JavaScript
- **Responsive Design**: Mobile-first approach with breakpoints
- **Modern UI**: Clean, professional design with smooth animations

### Code Quality
- **Component Structure**: Modular, reusable React components
- **Error Handling**: Comprehensive error boundaries and validation
- **Performance**: Optimized rendering and data fetching

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy the build folder
```

### Backend (Heroku/Railway)
```bash
cd backend
# Add Procfile: web: node app.js
# Set environment variables in hosting platform
```

## 📱 Screenshots

*Add screenshots of your application here*

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Developer

**Aditya Shelke**
- Email: adishelke10@gmail.com
- Location: Akurdi, Pune, Maharashtra, India
- Phone: +91 8007219118

---

## 🎯 Interview Talking Points

### Technical Highlights
1. **Full-Stack Development**: Complete MERN stack implementation
2. **Modern React**: Latest React 19 with hooks and context
3. **RESTful API**: Well-structured backend with proper routing
4. **Database Design**: Efficient MongoDB schema design
5. **Authentication**: Secure JWT-based authentication system
6. **Responsive Design**: Mobile-first, cross-device compatibility
7. **Data Visualization**: Interactive charts for financial insights
8. **State Management**: Efficient global state with React Context

### Problem-Solving Approach
- **User-Centric Design**: Intuitive interface for financial management
- **Security First**: Implemented proper authentication and data protection
- **Performance Optimization**: Efficient data fetching and rendering
- **Scalable Architecture**: Modular component structure for easy maintenance

### Business Value
- **Personal Finance Management**: Helps users track and analyze spending
- **Data-Driven Insights**: Visual analytics for better financial decisions
- **User Engagement**: Professional landing page with clear value proposition
- **Monetization Ready**: Pricing tiers and contact system implemented

---

*Built with ❤️ using the MERN Stack*