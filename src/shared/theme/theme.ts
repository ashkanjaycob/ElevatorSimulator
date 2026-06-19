export const theme = {
    breakpoints: ['480px', '768px', '1024px'],
    space: [0, 4, 8, 16, 24, 32, 48],
    fontSizes: [12, 14, 16, 18, 20, 24],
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
    },
    fonts: { body: 'system-ui, sans-serif' },
    fontWeights: { bold: 700 },
    radii: [0, 4, 8],
    sizes: {
    floor: ['70px', '85px', '100px'],   
    elevator: ['46px', '60px', '72px'],   
    elevatorHeight: ['60px', '75px', '90px'],
    },
    shadows: { small: '0 1px 3px rgba(0,0,0,0.12)', medium: '0 4px 6px rgba(0,0,0,0.1)' }
};
export type AppTheme = typeof theme;
