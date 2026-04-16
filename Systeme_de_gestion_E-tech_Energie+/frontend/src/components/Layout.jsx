import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  Zap,
  Bell,
  Search,
  ChevronDown,
  Sun,
  Moon,
  Shield,
  Activity,
  TrendingUp,
} from 'lucide-react';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      description: 'Overview and statistics',
    },
    {
      name: 'Clients',
      href: '/clients',
      icon: Users,
      description: 'Client management',
    },
    {
      name: 'Produits',
      href: '/products',
      icon: Package,
      description: 'Product catalog',
    },
    {
      name: 'Documents',
      href: '/documents',
      icon: FileText,
      description: 'Document handling',
    },
  ];

  const isActiveRoute = (path) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      case 'secretaire':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-primary-50 transition-colors duration-500 ${darkMode ? 'dark' : ''}`}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-energy-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-tech-400/5 rounded-full blur-3xl" />
      </div>

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-72 transform transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        <div className="h-full flex flex-col bg-gradient-to-b from-primary-900 via-primary-800 to-primary-900 shadow-2xl backdrop-blur-xl">
          {/* Logo area with animated gradient */}
          <div className="relative overflow-hidden px-6 py-8 border-b border-primary-700/50">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 via-energy-400/10 to-transparent animate-gradient" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-900/50" />
            <div className="relative">
              <Link to="/dashboard" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-energy-400 to-energy-600 flex items-center justify-center shadow-lg shadow-energy-500/30 group-hover:shadow-energy-500/50 transition-all duration-300 group-hover:scale-105">
                  <Zap className="h-6 w-6 text-white animate-pulse-glow" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-primary-100 transition-colors">
                    E-tech Energie
                  </h1>
                  <p className="text-xs text-primary-200">Modern Energy Dashboard</p>
                </div>
              </Link>
            </div>
          </div>

          {/* User info card with glass-morphism */}
          <div className="px-4 py-6">
            <div className="rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-xl hover:bg-white/15 transition-all duration-300 hover:scale-[1.02] cursor-default">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-semibold shadow-lg ring-2 ring-white/20">
                  {user?.nom?.[0] || user?.email?.[0] || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {user?.nom || 'Utilisateur'}
                  </p>
                  <p className="text-xs text-primary-200 truncate">
                    {user?.email || 'user@etech-energie.com'}
                  </p>
                  {user?.role && (
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold mt-1 ${getRoleBadgeColor(user.role)} ring-1 ring-white/20`}>
                      {user.role === 'admin' && <Shield className="w-3 h-3 mr-1" />}
                      {user.role}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-primary-600/50 scrollbar-track-transparent">
            <div className="text-xs font-semibold text-primary-300 uppercase tracking-wider mb-3 px-3 flex items-center">
              <Activity className="w-3 h-3 mr-2" />
              Main Menu
            </div>
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    group flex items-center px-3 py-3 rounded-xl transition-all duration-300 relative overflow-hidden
                    ${active
                      ? 'bg-gradient-to-r from-energy-500 to-energy-600 text-white shadow-lg shadow-energy-500/30 transform scale-[1.02]'
                      : 'text-primary-100 hover:bg-white/10 hover:text-white'
                    }
                  `}
                  onClick={() => setSidebarOpen(false)}
                >
                  {/* Hover effect background */}
                  {!active && (
                    <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  )}

                  <Icon
                    className={`h-5 w-5 flex-shrink-0 transition-all duration-300 relative z-10 ${active ? 'scale-110 rotate-3' : 'group-hover:scale-110 group-hover:rotate-3'}`}
                  />
                  <div className="ml-3 flex-1 relative z-10">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className={`text-xs transition-colors duration-300 ${active ? 'text-white/80' : 'text-primary-300 group-hover:text-primary-200'}`}>
                      {item.description}
                    </p>
                  </div>
                  {active && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white shadow-lg animate-pulse" />
                  )}

                  {/* Shimmer effect on hover */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
                </Link>
              );
            })}

            <div className="text-xs font-semibold text-primary-300 uppercase tracking-wider mt-6 mb-3 px-3 flex items-center">
              <Settings className="w-3 h-3 mr-2" />
              System
            </div>

            <Link
              to="/settings"
              className="group flex items-center px-3 py-3 rounded-xl text-primary-100 hover:bg-white/10 hover:text-white transition-all duration-300 relative overflow-hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Settings className="h-5 w-5 flex-shrink-0 group-hover:scale-110 group-hover:rotate-90 transition-all duration-300 relative z-10" />
              <div className="ml-3 relative z-10">
                <p className="text-sm font-medium">Paramètres</p>
                <p className="text-xs text-primary-300 group-hover:text-primary-200 transition-colors">System configuration</p>
              </div>
            </Link>

            <button
              className="w-full group flex items-center px-3 py-3 rounded-xl text-primary-100 hover:bg-red-500/20 hover:text-red-200 transition-all duration-300 relative overflow-hidden"
              onClick={handleLogout}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <LogOut className="h-5 w-5 flex-shrink-0 group-hover:scale-110 group-hover:-translate-x-1 transition-all duration-300 relative z-10" />
              <div className="ml-3 relative z-10">
                <p className="text-sm font-medium">Déconnexion</p>
                <p className="text-xs text-primary-300 group-hover:text-red-300 transition-colors">
                  Sign out of your account
                </p>
              </div>
            </button>
          </nav>

          {/* Footer with stats */}
          <div className="px-6 py-4 border-t border-primary-700/50 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-primary-300">System Status</span>
              <div className="flex items-center text-energy-400">
                <div className="w-2 h-2 rounded-full bg-energy-400 animate-pulse mr-2" />
                Online
              </div>
            </div>
            <p className="text-xs text-primary-400 text-center">
              © 2026 E-tech Energie. All rights reserved.
            </p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-72">
        {/* Top header with glass-morphism */}
        <header className={`sticky top-0 z-30 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-gray-200/50 shadow-lg' : 'bg-white/80 backdrop-blur-xl border-b border-gray-200/30'}`}>
          <div className="flex items-center justify-between px-4 lg:px-8 py-4">
            {/* Left: Mobile menu + Search + Breadcrumb */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:scale-105 transition-all duration-200"
              >
                {sidebarOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>

              {/* Search bar with enhanced styling */}
              <div className="hidden sm:block relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-energy-500 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-hover:text-primary-500 transition-colors duration-300" />
                <input
                  type="text"
                  placeholder="Search anything..."
                  className="w-64 pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-300 text-sm relative z-10"
                />
              </div>

              {/* Quick stats indicator */}
              <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-primary-50 to-energy-50 border border-primary-200">
                <TrendingUp className="w-4 h-4 text-primary-600" />
                <span className="text-xs font-medium text-primary-700">Active</span>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center space-x-3">
              {/* Theme toggle with enhanced effect */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:scale-105 transition-all duration-200 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-energy-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                {darkMode ? (
                  <Sun className="h-5 w-5 relative z-10 group-hover:rotate-45 transition-transform duration-300" />
                ) : (
                  <Moon className="h-5 w-5 relative z-10 group-hover:-rotate-12 transition-transform duration-300" />
                )}
              </button>

              {/* Notifications with badge */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:scale-105 transition-all duration-200 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-energy-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  <Bell className="h-5 w-5 relative z-10 group-hover:animate-ring" />
                  <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white animate-pulse" />
                </button>

                {/* Enhanced Notifications dropdown */}
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-xl shadow-2xl bg-white border border-gray-100 py-2 z-50 animate-slide-down">
                    <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-primary-50 to-energy-50">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                        <span className="px-2 py-0.5 rounded-full bg-primary-100 text-primary-700 text-xs font-medium">3 new</span>
                      </div>
                    </div>
                    <div className="py-2 max-h-64 overflow-y-auto">
                      <div className="px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-l-2 border-primary-500 bg-primary-50/30">
                        <p className="text-sm font-medium text-gray-900">New client registered</p>
                        <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                      </div>
                      <div className="px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                        <p className="text-sm font-medium text-gray-900">Order confirmed</p>
                        <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                      </div>
                      <div className="px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                        <p className="text-sm font-medium text-gray-900">System update available</p>
                        <p className="text-xs text-gray-500 mt-1">3 hours ago</p>
                      </div>
                    </div>
                    <div className="px-4 py-2 border-t border-gray-100">
                      <button className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Enhanced User menu */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200 group"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-semibold shadow-lg ring-2 ring-transparent group-hover:ring-primary-300 transition-all duration-300">
                    {user?.nom?.[0] || user?.email?.[0] || 'U'}
                  </div>
                  <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${profileOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Enhanced Profile dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl shadow-2xl bg-white border border-gray-100 py-2 z-50 animate-slide-down">
                    <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-primary-50 to-energy-50">
                      <p className="text-sm font-medium text-gray-900">{user?.nom || 'Utilisateur'}</p>
                      <p className="text-xs text-gray-500">{user?.email || 'user@etech-energie.com'}</p>
                      {user?.role && (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold mt-1 ${getRoleBadgeColor(user.role)}`}>
                          {user.role}
                        </span>
                      )}
                    </div>
                    <div className="py-2">
                      <Link
                        to="/settings"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors group"
                      >
                        <Settings className="h-4 w-4 mr-3 group-hover:rotate-90 transition-transform duration-300" />
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors group"
                      >
                        <LogOut className="h-4 w-4 mr-3 group-hover:-translate-x-1 transition-transform duration-300" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content with enhanced spacing */}
        <main className="p-4 lg:p-8 animate-fade-in">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
