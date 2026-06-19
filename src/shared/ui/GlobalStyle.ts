import { createGlobalStyle } from 'styled-components';
export const GlobalStyle = createGlobalStyle`
    *, *::before, *::after { box-sizing: border-box; }
    body {
        margin: 0; padding: 0;
        font-family: ${props => props.theme.fonts.body};
        background: ${props => props.theme.colors.background};
        color: ${props => props.theme.colors.text};
    }
`;
