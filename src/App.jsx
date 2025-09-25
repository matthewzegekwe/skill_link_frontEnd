
import React, { useState } from 'react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MobileNav from './components/MobileNav';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import ProjectsPage from './pages/ProjectsPage';
import WalletPage from './pages/WalletPage';
import SearchResultsPage from './pages/SearchResultsPage';
import UserDetailPage from './pages/UserDetailPage';
import ChatPage from './pages/ChatPage';
import AddProjectModal from './modals/AddProjectModal';
import HireModal from './modals/HireModal';
import TestimonialModal from './modals/TestimonialModal';
import AllTransactions from './pages/AllTransactions';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';


// Import icons for mockSearchResults (if needed)
import { Home, User, Star, MapPin, Briefcase, Plus, Menu, X, FolderKanban, Sparkles, MessageCircle, Send, Search, Check, ClipboardCopy, ArrowLeft } from 'lucide-react';

// import page components for routing
import DashboardPage from './pages/DashboardPage';
import MessagesPage from './pages/MessagesPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';
import SupportPage from './pages/SupportPage';
import OrdersPage from './pages/OrdersPage';

// Add these placeholder page components here:
// const DashboardPage = () => <div className="p-8">Dashboard (Coming soon)</div>;
// const MessagesPage = () => <div className="p-8">Messages (Coming soon)</div>;
// const NotificationsPage = () => <div className="p-8">Notifications (Coming soon)</div>;
// const SettingsPage = () => <div className="p-8">Settings (Coming soon)</div>;
// const SupportPage = () => <div className="p-8">Support / Help Center (Coming soon)</div>;
// const OrdersPage = () => <div className="p-8">My Orders / Hires (Coming soon)</div>;
const ServicesPage = () => <div className="p-8">My Services (Coming soon)</div>;
const FavoritesPage = () => <div className="p-8">Favorites / Saved (Coming soon)</div>;
const AnalyticsPage = () => <div className="p-8">Reports / Analytics (Coming soon)</div>;

const App = () => {
  // Auth state
  const [authPage, setAuthPage] = useState('login'); // 'login' or 'register'
  const [currentUser, setCurrentUser] = useState(() => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  });
  // Helper: get users from localStorage
  const getUsers = () => {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  };
  // Register handler
  const handleRegister = ({ name, email, password }) => {
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      alert('User already exists with this email.');
      return;
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    setAuthPage('login');
    alert('Registration successful! Please login.');
  };
  // Login handler
  const handleLogin = ({ email, password }) => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      alert('Invalid email or password.');
      return;
    }
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };
  // Logout handler
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };
  // State management
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [chatPartner, setChatPartner] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showHireModal, setShowHireModal] = useState(false);
  const [showTestimonialModal, setShowTestimonialModal] = useState(false);
  const [testimonialText, setTestimonialText] = useState('');
  const [isGeneratingTestimonial, setIsGeneratingTestimonial] = useState(false);
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);

  const [userProfile, setUserProfile] = useState({
    name: 'Zegekwe Myomter Matthew',
    title: 'Graphic Designer',
    location: 'Benue, Nigeria',
    rating: 4.8,
    reviews: 124,
    skills: ['UI/UX Design', 'Illustration', 'Logo Design', 'Branding'],
    portfolio: [
      'https://placehold.co/600x400/2563EB/ffffff?text=Project+1',
      'https://placehold.co/600x400/EC4899/ffffff?text=Project+2',
      'https://placehold.co/600x400/10B981/ffffff?text=Project+3',
    ],
    bio: "Passionate and detail-oriented Graphic Designer with over 5 years of experience creating stunning visuals that captivate audiences and elevate brands. Specializing in UI/UX, illustration, and brand identity, I am dedicated to delivering high-quality design solutions that meet client goals and exceed expectations."
  });
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'E-commerce Website Redesign',
      description: 'A full redesign of an existing e-commerce site to improve user experience and conversion rates.',
      status: 'In Progress',
    },
    {
      id: 2,
      name: 'Brand Identity Kit',
      description: 'Creating a complete brand identity, including logo, color palette, and typography.',
      status: 'Completed',
    },
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  const mockSearchResults = [
    {
      id: 1,
      name: 'David Mark',
      title: 'UI/UX Designer',
      rating: 4.9,
      reviews: 89,
      location: 'Ikeja, Lagos',
      avatar: 'https://placehold.co/128x128/94A3B8/ffffff?text=DM',
      skills: ['Figma', 'Prototyping', 'User Research', 'Wireframing'],
      portfolio: [
        'https://placehold.co/600x400/4F46E5/ffffff?text=App+UI+Mockup',
        'https://placehold.co/600x400/DC2626/ffffff?text=Website+Redesign',
      ],
    },
    {
      id: 2,
      name: 'Sarah Ade',
      title: 'Web Developer',
      rating: 4.7,
      reviews: 156,
      location: 'Lekki, Lagos',
      avatar: 'https://placehold.co/128x128/6B7280/ffffff?text=SA',
      skills: ['React', 'Node.js', 'APIs', 'Database Management'],
      portfolio: [
        'https://placehold.co/600x400/D946EF/ffffff?text=E-commerce+Platform',
        'https://placehold.co/600x400/4ADE80/ffffff?text=Portfolio+Site',
      ],
    },
    {
      id: 3,
      name: 'Chinedu Obi',
      title: 'Graphics Designer',
      rating: 4.8,
      reviews: 45,
      location: 'Surulere, Lagos',
      avatar: 'https://placehold.co/128x128/9CA3AF/ffffff?text=CO',
      skills: ['Photoshop', 'Illustration', 'Logo Design', 'Branding'],
      portfolio: [
        'https://placehold.co/600x400/FACC15/ffffff?text=Brand+Identity',
        'https://placehold.co/600x400/F472B6/ffffff?text=Social+Media+Graphics',
      ],
    },
  ];

  const handlePageChange = (page) => {
    // Set hash for navigation
    if (page === 'home') window.location.hash = '#/home';
    else if (page === 'profile') window.location.hash = '#/profile';
    else if (page === 'projects') window.location.hash = '#/projects';
    else if (page === 'wallet') window.location.hash = '#/wallet';
    else if (page === 'all_transactions') window.location.hash = '#/all-transactions';
    else window.location.hash = '#/home';
    setIsMenuOpen(false);
  };

  const handleAddProject = (newProject) => {
    setProjects([...projects, { id: projects.length + 1, ...newProject }]);
    setShowAddProjectModal(false);
  };

  // Dummy implementations for generateBio and generateTestimonial (replace with real API logic as needed)
  const generateBio = async () => {
    setIsGeneratingBio(true);
    // ...API call logic here...
    setTimeout(() => setIsGeneratingBio(false), 1000);
  };
  const generateTestimonial = async (project) => {
    setIsGeneratingTestimonial(true);
    // ...API call logic here...
    setTimeout(() => {
      setTestimonialText('This is a generated testimonial.');
      setShowTestimonialModal(true);
      setIsGeneratingTestimonial(false);
    }, 1000);
  };

  // Hash-based navigation logic
  const [hash, setHash] = useState(window.location.hash);
  React.useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    // Set initial hash if not present
    if (!window.location.hash) window.location.hash = '#/home';
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Derive currentPage from hash
  const getCurrentPageFromHash = (hash) => {
    if (hash === '#/wallet') return 'wallet';
    if (hash === '#/all-transactions') return 'all_transactions';
    if (hash === '#/profile') return 'profile';
    if (hash === '#/projects') return 'projects';
    if (hash === '#/nearby-talents') return 'nearby-talents';
    if (hash === '#/search_results') return 'search_results';
    if (hash === '#/user_detail') return 'user_detail';
    return 'home';
  };
  const currentPage = getCurrentPageFromHash(hash);

  // Auth-protected render
  const renderPage = () => {
    if (!currentUser) {
      if (authPage === 'register') {
        return <RegistrationPage onRegister={handleRegister} onSwitchToLogin={() => setAuthPage('login')} />;
      }
      return <LoginPage onLogin={handleLogin} onSwitchToRegister={() => setAuthPage('register')} />;
    }
    if (hash === '#/all-transactions') {
      return <AllTransactions />;
    }
    if (hash === '#/wallet') {
      return <WalletPage />;
    }
    if (hash === '#/profile') {
      return <ProfilePage userProfile={userProfile} generateBio={generateBio} isGeneratingBio={isGeneratingBio} setChatPartner={setChatPartner} handlePageChange={handlePageChange} />;
    }
    if (hash === '#/projects') {
      return <ProjectsPage projects={projects} setShowAddProjectModal={setShowAddProjectModal} generateTestimonial={generateTestimonial} isGeneratingTestimonial={isGeneratingTestimonial} showAddProjectModal={showAddProjectModal} AddProjectModal={AddProjectModal} handleAddProject={handleAddProject} showTestimonialModal={showTestimonialModal} TestimonialModal={TestimonialModal} testimonialText={testimonialText} setShowTestimonialModal={setShowTestimonialModal} />;
    }

    if (chatPartner) {
      return <ChatPage partner={chatPartner} setChatPartner={setChatPartner} />;
    }
    if (hash === '#/search_results') {
      return <SearchResultsPage searchTerm={searchTerm} onBack={() => handlePageChange('home')} mockSearchResults={mockSearchResults} setSelectedUser={setSelectedUser} handlePageChange={handlePageChange} />;
    }
    if (hash === '#/user_detail') {
      return <UserDetailPage user={selectedUser} onBack={() => handlePageChange('search_results')} setShowHireModal={setShowHireModal} setChatPartner={setChatPartner} handlePageChange={handlePageChange} showHireModal={showHireModal} HireModal={HireModal} />;
    }

    // ...inside renderPage()
if (hash === '#/dashboard') return <DashboardPage />;
if (hash === '#/messages') return <MessagesPage onSelectChat={setChatPartner}/>;
if (hash === '#/notifications') return <NotificationsPage />;
if (hash === '#/settings') return <SettingsPage />;
if (hash === '#/support') return <SupportPage />;
if (hash === '#/orders') return <OrdersPage />;
if (hash === '#/services') return <ServicesPage />;
if (hash === '#/favorites') return <FavoritesPage />;
if (hash === '#/analytics') return <AnalyticsPage />;
if (hash === '#/logout') { handleLogout(); return null; }
  // Default to home
  return <HomePage searchTerm={searchTerm} setSearchTerm={setSearchTerm} handlePageChange={handlePageChange} />;
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 flex flex-col lg:flex-row">
      {currentUser && (
        <>
          {/* Sidebar for desktop */}
          <div className="hidden lg:block">
          <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} currentPage={currentPage} handlePageChange={handlePageChange} />
          </div>
          <div className="flex-1 flex flex-col">
            {/* Header for mobile */}
            <div className="lg:hidden relative">
              <Header title="SkillLink" setIsMenuOpen={setIsMenuOpen} />
              <button onClick={handleLogout} className="absolute top-4 right-4 bg-red-100 text-red-600 px-3 py-1 rounded-lg text-sm font-semibold">Logout</button>
            </div>
            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
              {renderPage()}
            </main>
          </div>
          {/* Mobile Navigation */}
          <MobileNav currentPage={currentPage} handlePageChange={handlePageChange} />
        </>
      )}
      {!currentUser && (
        <main className="flex-1">
          {renderPage()}
        </main>
      )}
    </div>
  );
};

export default App;