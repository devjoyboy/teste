
import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { MOCK_USERS } from '../../lib/mockData';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeLogin, setActiveLogin] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setActiveLogin('form');
    setIsLoading(true);
    setError(null);
    try {
      await login(email, password);
      // On success, the AuthProvider will update the user state,
      // and the App component will redirect to the correct layout.
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
        setIsLoading(false);
        setActiveLogin(null);
    }
  };

  const handleQuickLogin = async (userEmail: string) => {
    setActiveLogin(userEmail);
    setIsLoading(true);
    setError(null);
    try {
      // Call login without a password to trigger the mock flow in AuthContext
      await login(userEmail);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
      setActiveLogin(null);
    }
  };

  const QuickLoginButton: React.FC<{ user: typeof MOCK_USERS[0] }> = ({ user }) => {
      const isButtonLoading = isLoading && activeLogin === user.email;
      return (
        <button
            type="button"
            onClick={() => handleQuickLogin(user.email)}
            disabled={isButtonLoading}
            className="w-full flex justify-center items-center px-4 py-2 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-slate-100 disabled:cursor-wait"
        >
          {isButtonLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>
          ) : (
            user.role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())
          )}
        </button>
      )
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary-600">Allexus</h1>
          <p className="mt-2 text-slate-600">Bem-vindo ao sistema de gerenciamento escolar.</p>
        </div>

        {/* Quick Login Section */}
        <div className="space-y-3">
          <p className="text-center text-sm font-medium text-slate-500">Para teste rápido, use:</p>
          <div className="grid grid-cols-2 gap-3">
            <QuickLoginButton user={MOCK_USERS[0]} />
            <QuickLoginButton user={MOCK_USERS[1]} />
            <QuickLoginButton user={MOCK_USERS[2]} />
            <QuickLoginButton user={MOCK_USERS[3]} />
          </div>
        </div>
        
        <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-slate-500">Ou entre com suas credenciais</span>
            </div>
        </div>


        <form className="space-y-6" onSubmit={handleLogin}>
          {error && <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm">{error}</div>}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <div className="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="ex: maria@escolaalpha.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password-login" className="block text-sm font-medium text-slate-700">
              Senha
            </label>
            <div className="mt-1">
              <input
                id="password-login"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="********"
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
             <div className="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300 rounded" />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
                Lembrar de mim
              </label>
            </div>
            <div className="text-sm">
              <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
                Esqueceu sua senha?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-primary-300 disabled:cursor-not-allowed"
            >
              {isLoading && activeLogin === 'form' ? (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Entrar'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;