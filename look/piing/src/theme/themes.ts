export type ThemeName =
    | "midnight-cyan"
    | "ember-cyan"
    | "violet-night"
    | "forest-signal"
    | "graphite-ice";

export type ThemeDefinition = {
    name: ThemeName;
    label: string;
    className: string;
    preview: {
        base: string;
        surface: string;
        accentA: string;
        accentB: string;
        text: string;
    };
};

export const themes: ThemeDefinition[] = [
    {
        name: "midnight-cyan",
        label: "Midnight Cyan",
        className: "theme-midnight-cyan",
        preview: {
            base: "#000000",
            surface: "#0a0f12",
            accentA: "#42e8f7",
            accentB: "#ff8a3d",
            text: "#d9f7fb",
        },
    },
    {
        name: "ember-cyan",
        label: "Ember Cyan",
        className: "theme-ember-cyan",
        preview: {
            base: "#020202",
            surface: "#16100d",
            accentA: "#ff8f52",
            accentB: "#52dff0",
            text: "#ffece3",
        },
    },
    {
        name: "violet-night",
        label: "Violet Night",
        className: "theme-violet-night",
        preview: {
            base: "#030205",
            surface: "#13111c",
            accentA: "#c4b5fd",
            accentB: "#7dd3fc",
            text: "#ece9ff",
        },
    },
    {
        name: "forest-signal",
        label: "Forest Signal",
        className: "theme-forest-signal",
        preview: {
            base: "#020403",
            surface: "#0f1814",
            accentA: "#8ef0bb",
            accentB: "#d6ff72",
            text: "#e3fff1",
        },
    },
    {
        name: "graphite-ice",
        label: "Graphite Ice",
        className: "theme-graphite-ice",
        preview: {
            base: "#020304",
            surface: "#13181d",
            accentA: "#91d6ff",
            accentB: "#d4f0ff",
            text: "#edf8ff",
        },
    },
];
