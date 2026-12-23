import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { signIn } from '../auth';

interface LocationState {
  from?: { pathname?: string };
}

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState | null;
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit(event: FormEvent) {
    event.preventDefault();
    if (signIn(username, password)) {
      navigate(state?.from?.pathname ?? '/dashboard', { replace: true });
      return;
    }
    setError('Those details are not recognised. Use the demo access below.');
  }

  return (
    <div className="login-page">
      <header className="landing-nav login-nav">
        <Link className="landing-brand" to="/">
          <img src="/logos/nigeria-coat-of-arms.svg" alt="Nigerian Coat of Arms" />
          <span>
            <strong>Nigeria Early Warning System</strong>
            <small>Unified National Multi-hazard Early Warning Portal</small>
          </span>
        </Link>
      </header>

      <main className="login-main">
        <form className="login-card" onSubmit={submit}>
          <p className="eyebrow dark">Officer access</p>
          <h1>Sign in to the dashboard</h1>
          <p className="muted">Use your NEWS officer details to open the multi-hazard dashboard.</p>

          <label>
            Username
            <input
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="admin"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="admin"
            />
          </label>

          {error && <p className="login-error" role="alert">{error}</p>}

          <button className="button-link login-submit" type="submit">Sign in</button>

          <p className="login-hint">
            Demo access: <strong>admin</strong> / <strong>admin</strong>. This is a local demo sign-in,
            not a real secure account.
          </p>
        </form>
      </main>
    </div>
  );
}
