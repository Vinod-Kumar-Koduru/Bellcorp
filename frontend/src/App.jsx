import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TransactionProvider } from './context/TransactionContext';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Explorer from './pages/Explorer';
import ProtectedRoute from './components/common/ProtectedRoute';

/* ---------------------------
   Layout Component
---------------------------- */

const Layout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50/50 font-sans text-gray-900 selection:bg-primary-100 selection:text-primary-900">
            {user && (
                <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 transition-all duration-300">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center gap-8">
                                <Link to="/dashboard" className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent flex items-center gap-2 hover:opacity-80 transition-opacity">
                                    <span>💰</span> ExpenseTracker
                                </Link>
                                <div className="hidden md:flex space-x-1">
                                    <Link
                                        to="/dashboard"
                                        className="text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        to="/explorer"
                                        className="text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                                    >
                                        Explorer
                                    </Link>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="hidden sm:flex flex-col items-end mr-2">
                                    <span className="text-sm font-medium text-gray-700">{user.name}</span>
                                    <span className="text-xs text-gray-500">{user.email}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="text-gray-500 hover:text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-medium transition-colors border border-transparent hover:border-red-100"
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>
            )}

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
                {children}
            </main>
        </div>
    );
};

/* ---------------------------
   App Routes Wrapper
---------------------------- */

const AppRoutes = () => {
    const { user } = useAuth();

    return (
        <Layout>
            <Routes>
                {/* Public Routes */}
                <Route
                    path="/login"
                    element={!user ? <Login /> : <Navigate to="/dashboard" />}
                />

                <Route
                    path="/register"
                    element={!user ? <Register /> : <Navigate to="/dashboard" />}
                />

                {/* Protected Routes */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/explorer"
                    element={
                        <ProtectedRoute>
                            <Explorer />
                        </ProtectedRoute>
                    }
                />

                {/* Default Route */}
                <Route
                    path="/"
                    element={
                        user ? <Navigate to="/dashboard" /> : <Navigate to="/register" />
                    }
                />

                {/* 404 Route */}
                <Route
                    path="*"
                    element={<h2 style={{ textAlign: 'center' }}>Page Not Found</h2>}
                />
            </Routes>
        </Layout>
    );
};

/* ---------------------------
   Main App Component
---------------------------- */

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <TransactionProvider>
                    <AppRoutes />
                </TransactionProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
