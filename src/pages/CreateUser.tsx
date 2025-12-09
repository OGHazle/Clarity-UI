import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../colors/schemes.tsx';
import axios from 'axios';

const CreateUserPage: React.FC = () => {
    const [superPassword, setSuperPassword] = useState('');
    const [totpCode, setTotpCode] = useState('');
    const [newUserName, setNewUserName] = useState('');
    const [newUserEmail, setNewUserEmail] = useState('');
    const [newUserPassword, setNewUserPassword] = useState('');
    const [newUserUsername, setNewUserUsername] = useState(''); // ✅ NEU: State für den Username
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const { buttonTheme, glassTheme, titleTheme } = useTheme();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const payload = {
                super_password: superPassword,
                totp_code: totpCode,
                new_user: {
                    name: newUserName,
                    email: newUserEmail,
                    password: newUserPassword,
                    username: newUserUsername, // ✅ WICHTIG: Username mit senden!
                },
            };
            const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
            await axios.post(`${API_BASE_URL}/create-user`, payload, {
                headers: { 'Content-Type': 'application/json' },
            });
            
            setSuccess('Benutzer erfolgreich erstellt!');
            setTimeout(() => navigate('/login'), 2000);

        } catch (err: any) {
            // ✅ KORRIGIERT: Robustere Fehlerbehandlung
            let errorMessage = 'Benutzererstellung fehlgeschlagen.'; // Standard-Fallback

            if (err.response?.data?.detail) {
                const detail = err.response.data.detail;
                if (Array.isArray(detail) && detail.length > 0) {
                    // Pydantic-Validierungsfehler (Array von Objekten)
                    errorMessage = detail[0].msg;
                } else if (typeof detail === 'string') {
                    // Ein einfacher String als Fehlermeldung vom Backend
                    errorMessage = detail;
                }
            } else if (err.message) {
                // Ein Standard-JavaScript-Fehler (z.B. Netzwerkfehler)
                errorMessage = err.message;
            }
            
            setError(errorMessage);
        }
    };

    return (
        <div className="flex h-screen w-screen items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
            <div className={`p-8 rounded-lg shadow-xl w-full max-w-md ${glassTheme}`}>
                <h2 className={`text-center mb-6 ${titleTheme}`}>Neuen Benutzer erstellen (Admin)</h2>
                
                {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                {success && <p className="text-green-500 text-sm text-center mb-4">{success}</p>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <fieldset className="border p-4 rounded">
                        <legend className="text-sm font-medium">Admin-Bestätigung</legend>
                        <input type="password" placeholder="Super-Passwort" value={superPassword} onChange={(e) => setSuperPassword(e.target.value)} className="w-full p-2 mb-2 border rounded" required />
                        <input type="text" placeholder="TOTP-Code" pattern="\d{6}" maxLength={6} value={totpCode} onChange={(e) => setTotpCode(e.target.value)} className="w-full p-2 border rounded" required />
                    </fieldset>
                    
                    <fieldset className="border p-4 rounded">
                        <legend className="text-sm font-medium">Neuer Benutzer</legend>
                        <input type="text" placeholder="Name" value={newUserName} onChange={(e) => setNewUserName(e.target.value)} className="w-full p-2 mb-2 border rounded" required />
                        <input type="email" placeholder="E-Mail" value={newUserEmail} onChange={(e) => setNewUserEmail(e.target.value)} className="w-full p-2 mb-2 border rounded" required />
                        {/* ✅ NEU: Eingabefeld für den Username */}
                        <input type="text" placeholder="Username" value={newUserUsername} onChange={(e) => setNewUserUsername(e.target.value)} className="w-full p-2 mb-2 border rounded" required />
                        <input type="password" placeholder="Passwort" value={newUserPassword} onChange={(e) => setNewUserPassword(e.target.value)} className="w-full p-2 border rounded" required />
                    </fieldset>

                    <button type="submit" className={`w-full py-2 px-4 rounded-md font-semibold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${buttonTheme}`}>
                        Benutzer erstellen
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

export default CreateUserPage;