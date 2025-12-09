import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext'; // Pfad prüfen!


// Optional: Props, falls wir sie von außen steuern wollen
interface LoginPageProps {
  className?: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ className }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/app'); // Oder '/app' je nach Route
    } catch (err: any) {
      console.error(err);
      setError('Login fehlgeschlagen. Bitte prüfen.');
    }
  };

  return (
    // WICHTIG: Kein h-screen oder bg-color hier, nur die Karte!
    <div className={`w-full max-w-md p-8 justify-self-center rounded-2xl shadow-2xl border border-white/20 bg-white/80 backdrop-blur-md ${className}`}>
      <div className="text-center mb-8">
        {/* Optional: Kleines Logo hier wiederholen */}
        <h2 className={`mb-2 text-2xl font-bold text-gray-800`}>Wilkommen zurück</h2>
        <p className="text-slate-500 text-sm">Bitte melde dich an, um fortzufahren.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="p-3 bg-red-50/80 border border-red-200 text-red-600 text-sm rounded-lg text-center">
            {error}
          </div>
        )}
        
        <div className="space-y-1">
          <label htmlFor="email" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">E-Mail</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all text-slate-800 placeholder-slate-400"
            placeholder="name@company.com"
            required
          />
        </div>
        
        <div className="space-y-1">
          <label htmlFor="password" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Passwort</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all text-slate-800 placeholder-slate-400"
            placeholder="••••••••"
            required
          />
        </div>
        
        <button type="submit" className={`w-full py-3.5 px-4 rounded-xl font-semibold text-white shadow-lg hover:shadow-blue-500/30 transition-all transform hover:-translate-y-0.5 bg-blue-600 hover:bg-blue-700`}>
          Anmelden
        </button>
      </form>
      
      <div className="mt-8 flex justify-around space-x-5 items-center text-sm">
        <Link to="/create-user" className="text-slate-500 hover:text-blue-600 transition-colors">
          Account erstellen   
        </Link>
        <Link to="/reset-password" className="text-slate-500  hover:text-blue-600 transition-colors">
          Passwort vergessen?
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;