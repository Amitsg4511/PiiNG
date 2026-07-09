import type { FormEvent } from "react";
import { BrandMark } from "./BrandMark";

export type AuthMode = "signin" | "signup";

type AuthScreenProps = {
  mode: AuthMode;
  name: string;
  age: number;
  email: string;
  password: string;
  confirmPassword: string;
  error: string;
  onModeChange: (mode: AuthMode) => void;
  onNameChange: (value: string) => void;
  onAgeChange: (value: number) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function AuthScreen({
  mode,
  name,
  age,
  email,
  password,
  confirmPassword,
  error,
  onModeChange,
  onNameChange,
  onAgeChange,
  onEmailChange,
  onPasswordChange,
  onConfirmPasswordChange,
  onSubmit,
}: AuthScreenProps) {
  const isSignup = mode === "signup";

  return (
    <div className="auth-layout">
      <section className="auth-hero">
        <div className="auth-badge">Secure chat access</div>
        <BrandMark />
        <h1 className="auth-title">
          {isSignup ? "Create your PiiNG account" : "Sign in to PiiNG"}
        </h1>
        <p className="auth-copy">
          {isSignup
            ? "Start private conversations, organize your inbox, and personalize your chat space in seconds."
            : "Pick up where you left off with your conversations, themes, and new chat history."}
        </p>

        <div className="auth-points">
          <div className="auth-point">
            <span>01</span>
            Fast access to your conversations
          </div>
          <div className="auth-point">
            <span>02</span>
            Theme-aware interface with a clean dark UI
          </div>
          <div className="auth-point">
            <span>03</span>
            Ready for future backend authentication hookup
          </div>
        </div>
      </section>

      <section className="auth-card">
        <div
          className="auth-tabs"
          role="tablist"
          aria-label="Authentication options"
        >
          <button
            className={mode === "signin" ? "auth-tab active" : "auth-tab"}
            type="button"
            onClick={() => onModeChange("signin")}
          >
            Sign in
          </button>
          <button
            className={mode === "signup" ? "auth-tab active" : "auth-tab"}
            type="button"
            onClick={() => onModeChange("signup")}
          >
            Sign up
          </button>
        </div>

        <div className="auth-card-copy">
          <h2>{isSignup ? "Set up your profile" : "Welcome back"}</h2>
          <p>
            {isSignup
              ? "Use the form below to create a new account view for the app."
              : "Enter your email and password to continue to your chats."}
          </p>
        </div>

        <form className="auth-form" onSubmit={onSubmit}>
          {isSignup ? (
            <label className="auth-field">
              <span>Full name</span>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
              />
            </label>
          ) : null}

          {isSignup ? (
            <label className="auth-field">
              <span>Age</span>
              <input
                type="number"
                placeholder="Enter your age"
                value={age}
                max={151}
                min={14}
                onChange={(event) => onAgeChange(Number(event.target.value))}
              />
            </label>
          ) : null}

          <label className="auth-field">
            <span>Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => onEmailChange(event.target.value)}
            />
          </label>

          <label className="auth-field">
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => onPasswordChange(event.target.value)}
            />
          </label>

          {isSignup ? (
            <label className="auth-field">
              <span>Confirm password</span>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(event) =>
                  onConfirmPasswordChange(event.target.value)
                }
              />
            </label>
          ) : null}

          {error ? <p className="auth-error">{error}</p> : null}

          <button className="auth-submit" type="submit">
            {isSignup ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "Need an account?"}{" "}
          <button
            className="auth-switch-button"
            type="button"
            onClick={() => onModeChange(isSignup ? "signin" : "signup")}
          >
            {isSignup ? "Sign in" : "Create one"}
          </button>
        </p>
      </section>
    </div>
  );
}
