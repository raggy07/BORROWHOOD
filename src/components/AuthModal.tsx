import { FormEvent, useEffect, useState } from 'react';
import { DEMO_ACCOUNT } from '../data/demoAuth';
import { DemoUser } from '../types';

export type AuthModalMode = 'login' | 'signup';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: AuthModalMode;
  onClose: () => void;
  onLoginSuccess: (user: DemoUser) => void;
  onVerifyLogin: (email: string, password: string) => DemoUser | null;
  onRegisterTempUser: (name: string, email: string, password: string) => DemoUser;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthModal({
  isOpen,
  initialMode,
  onClose,
  onLoginSuccess,
  onVerifyLogin,
  onRegisterTempUser,
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Signup fields
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirm, setShowSignupConfirm] = useState(false);

  // Feedback state
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setErrorMsg('');
    setSuccessMsg('');
    setLoginPassword('');
    setSignupPassword('');
    setSignupConfirmPassword('');
    setShowLoginPassword(false);
    setShowSignupPassword(false);
    setShowSignupConfirm(false);
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const switchMode = (nextMode: AuthModalMode) => {
    setMode(nextMode);
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmedEmail = loginEmail.trim();
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Please enter your password.');
      return;
    }

    const matchedUser = onVerifyLogin(trimmedEmail, loginPassword);
    if (!matchedUser) {
      setErrorMsg(
        'Incorrect email or password. Use the demo credentials shown below or click "Continue as Demo User".'
      );
      return;
    }

    setSuccessMsg(`Signed in as ${matchedUser.name} (Demo Session).`);
    onLoginSuccess(matchedUser);
    onClose();
  };

  const handleContinueAsDemo = () => {
    setErrorMsg('');
    setSuccessMsg('');
    onLoginSuccess({
      name: DEMO_ACCOUNT.name,
      email: DEMO_ACCOUNT.email,
      isTemporarySignup: false,
    });
    onClose();
  };

  const handleFillDemoCredentials = () => {
    setLoginEmail(DEMO_ACCOUNT.email);
    setLoginPassword(DEMO_ACCOUNT.password);
    setErrorMsg('');
  };

  const handleSignupSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmedName = signupName.trim();
    const trimmedEmail = signupEmail.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Full name must be at least 2 characters.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (signupPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (signupPassword !== signupConfirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    const tempUser = onRegisterTempUser(trimmedName, trimmedEmail, signupPassword);
    setSuccessMsg(
      `Temporary demo session created for ${tempUser.name}. No permanent account or server data was stored.`
    );

    // Clear password inputs immediately
    setSignupPassword('');
    setSignupConfirmPassword('');

    onLoginSuccess(tempUser);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-charcoal/70 p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-xl bg-light-surface border border-light-outline-variant overflow-hidden shadow-xl my-auto">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              DEMO MODE – NO REAL AUTHENTICATION
            </p>
            <h2
              id="auth-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {mode === 'login' ? 'Login to BORROWHOOD' : 'Create Demo Session'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-gutter-lg pt-gutter-md flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`flex-1 py-gutter-xs px-gutter-md rounded-full font-label text-label-md border transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-dark-charcoal text-electric-lime border-dark-charcoal'
                : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => switchMode('signup')}
            className={`flex-1 py-gutter-xs px-gutter-md rounded-full font-label text-label-md border transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-dark-charcoal text-electric-lime border-dark-charcoal'
                : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md max-h-[80vh] overflow-y-auto">
          {/* Disclaimer Banner */}
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              <strong className="text-light-on-surface">Simulated Demo Auth:</strong> Frontend-only college project preview. Passwords are never saved to localStorage or sessionStorage.
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-md bg-error-container text-on-error-container px-gutter-md py-gutter-sm font-body text-body-sm"
            >
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="rounded-md bg-success-container text-on-success-container px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs"
            >
              <p className="font-body text-body-sm">{successMsg}</p>
              <button
                type="button"
                onClick={onClose}
                className="self-start rounded-full bg-dark-charcoal text-electric-lime px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
              >
                Continue to BORROWHOOD
              </button>
            </div>
          )}

          {mode === 'login' ? (
            <>
              <form onSubmit={handleLoginSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="login-email" className="font-label text-label-md text-light-on-surface">
                    Email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="demo@borrowhood.in"
                    className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="login-password" className="font-label text-label-md text-light-on-surface">
                    Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="login-password"
                      type={showLoginPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm pr-11 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {showLoginPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-light-primary text-light-on-primary py-gutter-sm px-gutter-lg font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Login
                </button>
              </form>

              <button
                type="button"
                onClick={handleContinueAsDemo}
                className="w-full rounded-full bg-electric-lime text-on-electric-lime border border-electric-lime py-gutter-sm px-gutter-lg font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
              >
                Continue as Demo User
              </button>

              {/* Demo Credentials Display Box */}
              <div className="rounded-lg bg-dark-charcoal text-on-dark-charcoal p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-electric-lime">
                    DEMO ACCOUNT CREDENTIALS
                  </span>
                  <button
                    type="button"
                    onClick={handleFillDemoCredentials}
                    className="font-label text-label-sm text-on-dark-charcoal underline hover:text-electric-lime cursor-pointer"
                  >
                    Fill Credentials
                  </button>
                </div>
                <p className="font-body text-body-sm text-dark-on-surface">
                  Email: <span className="font-semibold text-electric-lime">{DEMO_ACCOUNT.email}</span>
                </p>
                <p className="font-body text-body-sm text-dark-on-surface">
                  Password: <span className="font-semibold text-electric-lime">{DEMO_ACCOUNT.password}</span>
                </p>
              </div>

              <p className="text-center font-body text-body-sm text-light-on-surface-variant">
                Don&apos;t have a demo session yet?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="font-label text-label-md text-light-on-surface underline hover:opacity-75 cursor-pointer"
                >
                  Sign Up
                </button>
              </p>
            </>
          ) : (
            <>
              <form onSubmit={handleSignupSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="signup-name" className="font-label text-label-md text-light-on-surface">
                    Full Name
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    autoComplete="name"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="e.g., Priya Nair"
                    className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="signup-email" className="font-label text-label-md text-light-on-surface">
                    Email
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="priya@college.edu"
                    className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="signup-password" className="font-label text-label-md text-light-on-surface">
                    Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="signup-password"
                      type={showSignupPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm pr-11 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword((prev) => !prev)}
                      aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {showSignupPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="signup-confirm" className="font-label text-label-md text-light-on-surface">
                    Confirm Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="signup-confirm"
                      type={showSignupConfirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={signupConfirmPassword}
                      onChange={(e) => setSignupConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm pr-11 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupConfirm((prev) => !prev)}
                      aria-label={showSignupConfirm ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {showSignupConfirm ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-electric-lime text-on-electric-lime border border-electric-lime py-gutter-sm px-gutter-lg font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Create Account
                </button>
              </form>

              <p className="text-center font-body text-body-sm text-light-on-surface-variant">
                Already have a demo account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-label text-label-md text-light-on-surface underline hover:opacity-75 cursor-pointer"
                >
                  Login
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
