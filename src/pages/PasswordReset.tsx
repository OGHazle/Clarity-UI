import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../colors/schemes.tsx';
import axios from 'axios';

const PasswordResetPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { buttonTheme, glassTheme, titleTheme } = useTheme();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
            await axios.post(`${API_BASE_URL}/request-password-reset`, { email }, {
                headers: { 'Content-Type': 'application/json' },
            });
            
            setSuccess('Wenn ein Konto existiert, wurde ein Reset-Link gesendet.');
            setTimeout(() => navigate('/login'), 3000);

        } catch (err: any) {
            setError(err.response?.data?.detail || 'Anfrage fehlgeschlagen.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 h-screen w-screen">
            <div className={`p-8 rounded-lg shadow-xl w-full max-w-md ${glassTheme}`}>
                <h2 className={`text-center mb-6 ${titleTheme}`}>Passwort zurücksetzen</h2>
                <p className="text-center text-gray-600 dark:text-gray-400 mb-4">Gib deine E-Mail ein, um einen Reset-Link anzufordern.</p>

                {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                {success && <p className="text-green-500 text-sm text-center mb-4">{success}</p>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">E-Mail</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            required
                        />
                    </div>
                    
                    <button type="submit" className={`w-full py-2 px-4 rounded-md font-semibold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${buttonTheme}`}>
                        Link anfordern
                    </button>
                </form>
                
                <div className="mt-6 text-center">
                    <Link to="/login" className="text-blue-500 hover:text-blue-700 hover:underline">
                        Zurück zum Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PasswordResetPage;