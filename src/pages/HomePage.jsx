import React from 'react';
import { Search, Star, MapPin, Users, ShieldCheck, Smartphone } from 'lucide-react';

const testimonials = [
  {
    name: "Jane Doe",
    feedback: "SkillLink connected me with amazing clients in my city. The process was smooth and secure!",
    location: "Abuja, Nigeria"
  },
  {
    name: "Samuel Ade",
    feedback: "I found a talented designer for my business in minutes. Highly recommended!",
    location: "Lagos, Nigeria"
  }
];

const featuredTalents = [
  {
    name: "David Mark",
    title: "UI/UX Designer",
    rating: 4.9,
    location: "Ikeja, Lagos",
    avatar: "https://placehold.co/128x128/94A3B8/ffffff?text=DM"
  },
  {
    name: "Sarah Ade",
    title: "Web Developer",
    rating: 4.7,
    location: "Lekki, Lagos",
    avatar: "https://placehold.co/128x128/6B7280/ffffff?text=SA"
  }
];

const recentProjects = [
  {
    name: "Brand Identity Kit",
    desc: "Complete branding for a startup, including logo and color palette."
  },
  {
    name: "E-commerce Redesign",
    desc: "Modern UI/UX for a local online store."
  }
];

const faqs = [
  {
    q: "How do I hire a talent?",
    a: "Search for a skill, view profiles, and click 'Hire' to start a chat."
  },
  {
    q: "Is my payment secure?",
    a: "Yes, all payments are processed securely through our platform."
  }
];

const HomePage = ({ searchTerm, setSearchTerm, handlePageChange }) => (
  <div className="p-4 sm:p-6 lg:p-8 space-y-8">

    {/* Hero/Search */}
    <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold mb-2">Find Local Talent</h2>
      <p className="text-indigo-100">Browse a wide range of services from skilled individuals in your community.</p>
      <div className="mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
        <div className="relative flex-grow">
          <input 
            type="text" 
            placeholder="Search for a skill..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-5 pr-12 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button
            onClick={() => handlePageChange('search_results')}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
          >
            <Search size={20} />
          </button>
        </div>
        <button onClick={() => handlePageChange('profile')} className="bg-transparent border border-white text-white px-4 py-2 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition-colors">
          Become a Provider
        </button>
      </div>
    </div>

    {/* How It Works */}
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">How It Works</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div>
          <div className="flex justify-center mb-2"><Search size={32} className="text-indigo-600" /></div>
          <h4 className="font-semibold">1. Search</h4>
          <p className="text-gray-500 text-sm">Find talents by skill, category, or location.</p>
        </div>
        <div>
          <div className="flex justify-center mb-2"><Users size={32} className="text-indigo-600" /></div>
          <h4 className="font-semibold">2. Connect</h4>
          <p className="text-gray-500 text-sm">Chat and negotiate directly with providers.</p>
        </div>
        <div>
          <div className="flex justify-center mb-2"><ShieldCheck size={32} className="text-indigo-600" /></div>
          <h4 className="font-semibold">3. Hire Securely</h4>
          <p className="text-gray-500 text-sm">Pay securely and leave a review after the job.</p>
        </div>
      </div>
    </div>

    {/* Featured Talents */}
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Featured Talents</h3>
      <div className="flex flex-wrap gap-6">
        {featuredTalents.map((talent, idx) => (
          <div key={idx} className="flex items-center bg-gray-50 rounded-xl p-4 shadow hover:shadow-md transition w-full md:w-1/3">
            <img src={talent.avatar} alt={talent.name} className="w-16 h-16 rounded-full border-2 border-indigo-200 mr-4" />
            <div>
              <h4 className="font-bold text-gray-800">{talent.name}</h4>
              <p className="text-indigo-600 text-sm">{talent.title}</p>
              <div className="flex items-center text-gray-500 text-xs mt-1">
                <Star size={14} className="text-yellow-400 mr-1" fill="currentColor" />
                {talent.rating}
                <span className="mx-2">|</span>
                <MapPin size={12} className="mr-1" />
                {talent.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Popular Categories */}
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Popular Categories</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Web Dev', 'Graphic Design', 'Photography', 'Phone Repair'].map((cat, index) => (
          <div key={index} className="bg-gray-100 p-4 rounded-xl text-center hover:bg-gray-200 transition-colors cursor-pointer">
            <span className="text-sm font-medium text-gray-700">{cat}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Recent Projects */}
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recentProjects.map((proj, idx) => (
          <div key={idx} className="bg-gray-100 p-4 rounded-xl">
            <h4 className="font-semibold text-gray-700">{proj.name}</h4>
            <p className="text-gray-500 text-sm">{proj.desc}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Testimonials */}
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">What People Are Saying</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials.map((t, idx) => (
          <div key={idx} className="bg-indigo-50 p-4 rounded-xl">
            <p className="italic text-gray-700 mb-2">"{t.feedback}"</p>
            <div className="flex items-center text-sm text-gray-600">
              <span className="font-bold">{t.name}</span>
              <span className="mx-2">•</span>
              <MapPin size={14} className="mr-1" />
              {t.location}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* FAQ */}
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h3>
      <div className="space-y-3">
        {faqs.map((faq, idx) => (
          <div key={idx}>
            <h4 className="font-semibold text-gray-700">{faq.q}</h4>
            <p className="text-gray-500 text-sm">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Security & Trust */}
    <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center space-x-4">
      <ShieldCheck size={36} className="text-indigo-600" />
      <div>
        <h3 className="text-xl font-bold text-gray-800">Security & Trust</h3>
        <p className="text-gray-500 text-sm">Your safety is our priority. All payments are protected and your data is secure.</p>
      </div>
    </div>

    {/* Mobile App Promotion */}
    <div className="bg-indigo-100 p-6 rounded-2xl shadow-lg flex items-center space-x-4">
      <Smartphone size={36} className="text-indigo-600" />
      <div>
        <h3 className="text-xl font-bold text-indigo-800">Get Our Mobile App</h3>
        <p className="text-indigo-700 text-sm">Coming soon to iOS & Android for even easier access to local talent!</p>
      </div>
    </div>

    {/* Call to Action */}
    <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg text-center">
      <h3 className="text-2xl font-bold mb-2">Ready to get started?</h3>
      <p className="mb-4">Join SkillLink today and connect with the best talents near you.</p>
      <button
        onClick={() => handlePageChange('register')}
        className="bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold hover:bg-indigo-100 transition-colors"
      >
        Sign Up Free
      </button>
    </div>
  </div>
);

export default HomePage;