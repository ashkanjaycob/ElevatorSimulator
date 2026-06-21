import { createGlobalStyle } from 'styled-components';
export const GlobalStyle = createGlobalStyle`
    *, *::before, *::after { box-sizing: border-box; }
    body {
        margin: 0; padding: 0;
        font-family: ${props => props.theme.fonts.body};
        background: ${props => props.theme.colors.background};
        color: ${props => props.theme.colors.text};
        font-size: 14px;
    }
    h1, h2, h3, h4, h5, h6 {
        font-size: 18px;
    }
    article {
        font-size: 14px;
    }
`;
