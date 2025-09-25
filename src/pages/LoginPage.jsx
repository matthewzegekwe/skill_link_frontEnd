import React, { useState } from 'react';
import HomePage from './HomePage';

const LoginPage = ({ onLogin, onSwitchToRegister, ...homeProps }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Both fields are required.');
      return;
    }
    onLogin({ email, password });
  };

  return (
    <div className="relative min-h-screen">
      {/* Background HomePage with blur and dim */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full overflow-auto">
          <div className=" brightness-40 pointer-events-none select-none">
            <HomePage {...homeProps} />
          </div>
        </div>
      </div>
      {/* Overlay Login Form */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <form onSubmit={handleSubmit} className="bg-white bg-opacity-95 p-8 rounded-xl shadow-lg w-full max-w-md space-y-6">
          <h2 className="text-2xl font-bold text-center text-indigo-600">Login</h2>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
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
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">Login</button>
          <div className="text-center text-sm">
            Don't have an account?{' '}
            <button type="button" className="text-indigo-600 hover:underline" onClick={onSwitchToRegister}>Register</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;