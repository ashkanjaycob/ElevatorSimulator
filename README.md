# Elevator Simulator Task - For JobTestPrep

## Architecture : Feature-Sliced Design (FSD)

 **How it is structured:** The src directory uses Feature-Sliced Design (FSD), cleanly dividing the codebase into entities (core mathematical logic and data for buildings/elevators), widgets (complex visual layouts like the Simulator), and shared (reusable UI tokens and localization).

 **Why it is used here:** This highly modular approach strictly separates the heavy mathematical routing algorithms from the physical React UI components, preventing "spaghetti code" and guaranteeing that the complex simulation logic remains deeply scalable and easy to unit test.

## TechStack
- **Core**: React 19, TypeScript, Vite
- **Styling**: `styled-components`, `styled-system`
- **Unit Testing**: Jest & `ts-jest` (pure logic testing)
- **E2E Testing**: Cypress (full user journey testing)
## Getting Started
### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.
### Installation
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Start the local development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.
   Also available on Vercel =>>>>>>>>>>>> https://elevator-simulator-beryl.vercel.app/
### Adding New Languages (Vercel/GitHub Workflow)
Because this application is designed for serverless environments like Vercel, "dropping a file" means committing it to your code repository. The Vite build system will ignore the `public` folder during compilation, so no JavaScript rebuilds are necessary.
1. Go to your GitHub repository and navigate to the `public/locales/` folder.
2. Add a new JSON file (e.g., `es.json`) with your translated values.
3. Edit the `public/locales/registry.json` file in GitHub and add your new language code to the list.
4. Commit the changes. Vercel will auto-deploy the static files instantly, and your new language will appear upon refreshing the browser!
## Testing
The project employs a dual-layered testing strategy to guarantee stability.
**Run Unit Tests (Jest)**
Tests the raw mathematical dispatch logic, ensuring the `calculateEstimatedSeconds` formula correctly handles distances and door operation penalties.
```bash
npm test
```
**Run End-to-End Tests (Cypress)**
Simulates a real user interacting with the UI, clicking call buttons, adding buildings, and verifying DOM updates.
```bash
npm run test:e2e
npm run cypress:open
```
---