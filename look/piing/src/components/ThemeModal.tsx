import type { ThemeDefinition, ThemeName } from "../theme/themes";

type ThemeModalProps = {
    themes: ThemeDefinition[];
    activeTheme: ThemeName;
    onClose: () => void;
    onChange: (theme: ThemeName) => void;
};

export function ThemeModal({
    themes,
    activeTheme,
    onClose,
    onChange,
}: ThemeModalProps) {
    return (
        <div className="modal-overlay" role="presentation" onClick={onClose}>
            <div
                className="modal-card theme-modal"
                role="dialog"
                aria-modal="true"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="modal-header">
                    <h3>Appearance</h3>
                    <button
                        type="button"
                        className="close-button"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <div className="theme-modal-body">
                    <p className="theme-modal-copy">
                        Choose a dark theme for piing.
                    </p>
                    <div className="theme-grid">
                        {themes.map((theme) => (
                            <button
                                key={theme.name}
                                type="button"
                                className={
                                    theme.name === activeTheme
                                        ? "theme-card active"
                                        : "theme-card"
                                }
                                onClick={() => onChange(theme.name)}
                            >
                                <span className="theme-card-title">
                                    {theme.label}
                                </span>
                                <span
                                    className="theme-card-preview"
                                    style={{
                                        background: `linear-gradient(135deg, ${theme.preview.base} 0%, ${theme.preview.surface} 45%, ${theme.preview.accentA} 75%, ${theme.preview.accentB} 100%)`,
                                        boxShadow: `inset 0 0 0 1px ${theme.preview.surface}, 0 0 0 1px ${theme.preview.accentA}22`,
                                    }}
                                >
                                    <span className="theme-card-dot-row">
                                        <span
                                            style={{
                                                background:
                                                    theme.preview.accentA,
                                            }}
                                        />
                                        <span
                                            style={{
                                                background:
                                                    theme.preview.accentB,
                                            }}
                                        />
                                        <span
                                            style={{
                                                background: theme.preview.text,
                                            }}
                                        />
                                    </span>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
