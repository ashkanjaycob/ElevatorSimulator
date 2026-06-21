/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    moduleNameMapper: {
        '\\.(mp3|wav|png|jpg|jpeg|svg)$': '<rootDir>/__mocks__/fileMock.js'
    },
    transform: {
        '^.+\\.tsx?$': ['ts-jest', { 
            tsconfig: {
                verbatimModuleSyntax: false,
                esModuleInterop: true,
                types: ["vite/client"]
            }
        }]
    }
};