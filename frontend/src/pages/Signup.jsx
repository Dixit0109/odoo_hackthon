import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, Copy, CheckCircle, ArrowRight } from 'lucide-react';
import axios from 'axios';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Fleet Manager');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // One-time credential modal state
  const [showCredentialModal, setShowCredentialModal] = useState(false);
  const [savedCredentials, setSavedCredentials] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showModalPassword, setShowModalPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await axios.post('http://localhost:5050/api/auth/register', { name, email, password, role });
      // Save credentials locally for ONE-TIME display only
      setSavedCredentials({ name, email, password, role });
      setShowCredentialModal(true);
      // Clear the form
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCredentials = () => {
    const text = `Email: ${savedCredentials.email}\nPassword: ${savedCredentials.password}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleProceedToLogin = () => {
    // Destroy the credentials from memory — they're gone forever
    setSavedCredentials(null);
    setShowCredentialModal(false);
    navigate('/login');
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)', position: 'relative' }}>
      
      {/* ─── ONE-TIME CREDENTIAL MODAL ─── */}
      {showCredentialModal && savedCredentials && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(8px)',
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{
            background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem',
            width: '460px',
            maxWidth: '90vw',
            boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
            animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Gradient accent bar */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
              background: 'var(--accent-gradient)'
            }} />

            {/* Success icon */}
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'rgba(5, 205, 153, 0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.25rem'
            }}>
              <ShieldCheck size={32} color="var(--success)" />
            </div>

            <h2 style={{ textAlign: 'center', fontSize: '1.4rem', marginBottom: '0.5rem' }}>
              Account Created Successfully!
            </h2>
            <p style={{
              textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem',
              marginBottom: '1.5rem', lineHeight: '1.6'
            }}>
              Save your credentials below. <strong style={{ color: 'var(--danger)' }}>
              Your password will NOT be shown again</strong> after you close this dialog.
            </p>

            {/* Credentials card */}
            <div style={{
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem',
              marginBottom: '1.5rem',
              border: '1px solid rgba(67, 24, 255, 0.1)'
            }}>
              <div style={{ marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  Name
                </span>
                <div style={{ fontWeight: 600, marginTop: '0.25rem', color: 'var(--text-primary)' }}>
                  {savedCredentials.name}
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  Email
                </span>
                <div style={{ fontWeight: 600, marginTop: '0.25rem', color: 'var(--text-primary)' }}>
                  {savedCredentials.email}
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  Role
                </span>
                <div style={{ marginTop: '0.25rem' }}>
                  <span style={{
                    display: 'inline-flex', padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(67, 24, 255, 0.1)',
                    color: 'var(--accent-primary)',
                    fontSize: '0.85rem', fontWeight: 700
                  }}>
                    {savedCredentials.role}
                  </span>
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  Password
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                  <code style={{
                    fontWeight: 600, color: 'var(--text-primary)',
                    fontFamily: 'monospace', fontSize: '1rem',
                    letterSpacing: showModalPassword ? '0.05em' : '0.2em'
                  }}>
                    {showModalPassword ? savedCredentials.password : '•'.repeat(savedCredentials.password.length)}
                  </code>
                  <button
                    onClick={() => setShowModalPassword(!showModalPassword)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'var(--text-secondary)', display: 'flex', padding: '4px'
                    }}
                    title={showModalPassword ? 'Hide password' : 'Reveal password'}
                  >
                    {showModalPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={handleCopyCredentials}
                className="btn btn-secondary"
                style={{
                  flex: 1, padding: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                }}
              >
                {copied ? <CheckCircle size={18} color="var(--success)" /> : <Copy size={18} />}
                {copied ? 'Copied!' : 'Copy Credentials'}
              </button>
              <button
                onClick={handleProceedToLogin}
                className="btn btn-primary"
                style={{
                  flex: 1, padding: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                }}
              >
                Go to Login
                <ArrowRight size={18} />
              </button>
            </div>

            <p style={{
              textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)',
              marginTop: '1rem', lineHeight: '1.5'
            }}>
              🔒 This is the only time your password is visible. It's stored securely as an encrypted hash in our database.
            </p>
          </div>
        </div>
      )}

      {/* ─── SIGNUP FORM ─── */}
      <div className="card animate-fade-in" style={{ width: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'monospace', letterSpacing: '2px' }}>Transit<span style={{color: 'var(--accent-primary)'}}>Ops</span></h1>
          <p className="text-muted">Create a new account</p>
        </div>
        
        {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center', padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: 'rgba(238, 93, 80, 0.08)' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. John Doe"
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="e.g. john@example.com"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Role</label>
            <select 
              className="form-input" 
              value={role} 
              onChange={e => setRole(e.target.value)}
              style={{ appearance: 'auto' }}
              required
            >
              <option value="Fleet Manager">Fleet Manager</option>
              <option value="Driver">Driver</option>
              <option value="Safety Officer">Safety Officer</option>
              <option value="Financial Analyst">Financial Analyst</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input 
                type={showPassword ? 'text' : 'password'} 
                className="form-input" 
                placeholder="Create a strong password"
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                style={{ paddingRight: '2.75rem' }}
                minLength={6}
                required 
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem', display: 'block' }}>
              Minimum 6 characters. Your password will be encrypted and never visible again.
            </span>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Already have an account? </span>
          <Link to="/login" style={{ color: 'var(--accent-primary)', fontWeight: 'bold', textDecoration: 'none' }}>
            Sign In
          </Link>
        </div>
      </div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Signup;
