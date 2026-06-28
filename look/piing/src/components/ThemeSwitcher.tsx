import type { ThemeDefinition, ThemeName } from "../theme/themes";

type ThemeSwitcherProps = {
    themes: ThemeDefinition[];
    activeTheme: ThemeName;
    onChange: (theme: ThemeName) => void;
};

export function ThemeSwitcher({
    themes,
    activeTheme,
    onChange,
}: ThemeSwitcherProps) {
    return (
        <div className="theme-switcher" aria-label="Theme switcher">
            {themes.map((theme) => (
                <button
                    key={theme.name}
                    type="button"
                    className={
                        theme.name === activeTheme
                            ? "theme-chip active"
                            : "theme-chip"
                    }
                    onClick={() => onChange(theme.name)}
                >
                    {theme.label}
                </button>
            ))}
        </div>
    );
}
