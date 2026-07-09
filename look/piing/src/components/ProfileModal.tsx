import type { FormEvent } from 'react';

type ProfileModalProps = {
  name: string;
  age: number;
  email: string;
  newPassword: string;
  confirmPassword: string;
  passwordError: string;
  onClose: () => void;
  onNewPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onSubmitPasswordChange: (event: FormEvent<HTMLFormElement>) => void;
  onLogout: () => void;
};

export function ProfileModal({
  name,
  age,
  email,
  newPassword,
  confirmPassword,
  passwordError,
  onClose,
  onNewPasswordChange,
  onConfirmPasswordChange,
  onSubmitPasswordChange,
  onLogout,
}: ProfileModalProps) {
  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <div className="modal-card profile-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h3>Your profile</h3>
          <button type="button" className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="profile-body">
          <div className="profile-summary">
            <div className="profile-row">
              <span>Name</span>
              <strong>{name || '—'}</strong>
            </div>
            <div className="profile-row">
              <span>Age</span>
              <strong>{age || '—'}</strong>
            </div>
            <div className="profile-row">
              <span>Email</span>
              <strong>{email || '—'}</strong>
            </div>
          </div>

          <form className="profile-password-form" onSubmit={onSubmitPasswordChange}>
            <h4>Change password</h4>
            <label className="auth-field">
              <span>New password</span>
              <input
                type="password"
                value={newPassword}
                onChange={(event) => onNewPasswordChange(event.target.value)}
                placeholder="Enter new password"
              />
            </label>

            <label className="auth-field">
              <span>Confirm password</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => onConfirmPasswordChange(event.target.value)}
                placeholder="Confirm new password"
              />
            </label>

            {passwordError ? <p className="auth-error">{passwordError}</p> : null}

            <button className="auth-submit" type="submit">
              Update password
            </button>
          </form>

          <button className="logout-button" type="button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
