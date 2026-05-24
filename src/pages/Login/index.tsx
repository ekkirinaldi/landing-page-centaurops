import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { usePublicPageScroll } from '@/hooks/usePublicPageScroll';

export default function LoginPage() {
  usePublicPageScroll();
  const { user, loading, login } = useAuth();
  const location = useLocation();
  const from =
    (location.state as { from?: string } | null)?.from ?? '/overview/command-center';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to={from} replace />;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password, from);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--co-bg-base)',
        padding: 24,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 400,
          background: 'var(--co-bg-panel)',
          border: '1px solid var(--co-border-default)',
          borderRadius: 'var(--radius-md)',
          padding: '32px 28px',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-lg)',
            fontWeight: 700,
            color: 'var(--co-text-primary)',
            marginBottom: 4,
          }}
        >
          CentaurOps
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--co-cyan-400)',
            letterSpacing: 'var(--tracking-widest)',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          // Platform sign in
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <label
            htmlFor="login-email"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--co-text-muted)',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
            }}
          >
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              background: 'var(--co-bg-elevated)',
              border: '1px solid var(--co-border-default)',
              borderRadius: 'var(--radius-sm)',
              padding: '10px 12px',
              color: 'var(--co-text-primary)',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
            }}
          />

          <label
            htmlFor="login-password"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--co-text-muted)',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
            }}
          >
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{
              background: 'var(--co-bg-elevated)',
              border: '1px solid var(--co-border-default)',
              borderRadius: 'var(--radius-sm)',
              padding: '10px 12px',
              color: 'var(--co-text-primary)',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
            }}
          />

          {error && (
            <div
              role="alert"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                color: 'var(--co-red)',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || loading}
            style={{
              marginTop: 8,
              padding: '12px 16px',
              background: 'var(--co-cyan-400)',
              color: 'var(--co-bg-base)',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              fontWeight: 700,
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
              cursor: submitting ? 'wait' : 'pointer',
              opacity: submitting || loading ? 0.7 : 1,
            }}
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <Link
            to="/"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              color: 'var(--co-text-muted)',
              textDecoration: 'none',
            }}
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
