const baseTheme = {
    breakpoints: ['480px', '768px', '1024px'],
    space: [0, 4, 8, 16, 24, 32, 48],
    fontSizes: [12, 14, 16, 18, 20, 24],
    fonts: { body: 'system-ui, sans-serif' },
    fontWeights: { bold: 700 },
    radii: [0, 4, 8],
    sizes: {
        floor: ['50px', '85px', '100px'],   
        elevator: ['32px', '60px', '72px'],   
        elevatorHeight: ['42px', '75px', '90px'],
    },
    shadows: { small: '0 1px 3px rgba(0,0,0,0.12)', medium: '0 4px 6px rgba(0,0,0,0.1)' }
};

export const lightTheme = {
    ...baseTheme,
    colors: {
        primary: '#3a86ff',
        secondary: '#8338ec',
        building: '#bcbcbd',
        shaft: '#919296',
        window: '#374151',
        text: '#1a1a2e',
        background: '#f5f5f5',
        accent: '#ff6b6b',
        surface: '#ffffff',
        muted: '#e2e8f0',
        inputBorder: '#ccc',
    }
};

export const darkTheme = {
    ...baseTheme,
    colors: {
        primary: '#3a86ff',
        secondary: '#8338ec',
        building: '#5a5a5c',
        shaft: '#404144',
        window: '#1e293b',
        text: '#f8fafc',
        background: '#0f172a',
        accent: '#ff6b6b',
        surface: '#1e293b',
        muted: '#334155',
        inputBorder: '#475569',
    }
};

export type AppTheme = typeof lightTheme;
