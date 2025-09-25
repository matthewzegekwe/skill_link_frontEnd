import React, { useState } from "react";
import { User, Moon, Sun, Settings } from "lucide-react";

const SettingsPage = () => {
  const [theme, setTheme] = useState("light");
  const [profile, setProfile] = useState({
    name: "Zegekwe Myomter Matthew",
    email: "user@email.com",
    location: "Benue, Nigeria",
  });

  const handleThemeToggle = () => {
    setTheme(theme === "light" ? "dark" : "light");
    // For real theme switching, add logic to update <body> class or context
  };

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    // Save logic here (API/localStorage)
    alert("Settings saved!");
  };

  return (
    <div className="p-4 sm:p-8 max-w-2xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center">
        <Settings className="mr-2" /> Settings
      </h2>

      {/* Profile Section */}
      <form onSubmit={handleSave} className="bg-white rounded-xl shadow p-6 space-y-4">
        <h3 className="text-lg font-semibold mb-2 flex items-center">
          <User className="mr-2" /> Profile
        </h3>
        <div>
          <label className="block text-gray-600 mb-1">Name</label>
          <input
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={profile.email}
            onChange={handleProfileChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-1">Location</label>
          <input
            name="location"
            value={profile.location}
            onChange={handleProfileChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
        </div>
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Save Changes
        </button>
      </form>

      {/* Theme Toggle */}
      <div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
        <div className="flex items-center">
          <Moon className="mr-2 text-gray-500" />
          <span className="font-medium text-gray-700">Dark Mode</span>
        </div>
        <button
          onClick={handleThemeToggle}
          className={`flex items-center px-4 py-2 rounded-full transition ${
            theme === "dark"
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {theme === "dark" ? <Sun className="mr-2" /> : <Moon className="mr-2" />}
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* App Preferences */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-2">App Preferences</h3>
        <div className="flex items-center justify-between mb-3">
          <span className="text-gray-700">Enable Notifications</span>
          <input type="checkbox" className="toggle toggle-indigo" defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-700">Email Updates</span>
          <input type="checkbox" className="toggle toggle-indigo" />
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;