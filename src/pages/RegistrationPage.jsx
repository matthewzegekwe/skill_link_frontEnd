import React, { useState } from 'react';
import HomePage from './HomePage';

const RegistrationPage = ({ onRegister, onSwitchToLogin, ...homeProps }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }
    onRegister({ name, email, password });
  };

  return (
    <div className="relative min-h-screen">
      {/* Background HomePage with blur and dim */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full overflow-auto">
          <div className="brightness-40 pointer-events-none select-none">
            <HomePage {...homeProps} />
          </div>
        </div>
      </div>
      {/* Overlay Registration Form */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <form onSubmit={handleSubmit} className="bg-white bg-opacity-95 p-8 rounded-xl shadow-lg w-full max-w-md space-y-6">
          <h2 className="text-2xl font-bold text-center text-indigo-600">Register</h2>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">Register</button>
          <div className="text-center text-sm">
            Already have an account?{' '}
            <button type="button" className="text-indigo-600 hover:underline" onClick={onSwitchToLogin}>Login</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage;