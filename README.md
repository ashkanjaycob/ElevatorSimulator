# Elevator Simulator Task - For JobTestPrep

## 🛠️ TechStack
- **Core**: React 19, TypeScript, Vite
- **Styling**: `styled-components`, `styled-system`
- **Unit Testing**: Jest & `ts-jest` (pure logic testing)
- **E2E Testing**: Cypress (full user journey testing)
## 🚀 Getting Started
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
### Adding New Languages
To add a new language without rebuilding the application:
1. Copy an existing JSON file in `/public/locales/` (e.g., `en.json`) and rename it (e.g., `es.json`).
2. Translate the values inside the new JSON file.
3. Open `/public/locales/registry.json` and add your new language code to the list.
4. Refresh your browser!
## 🧪 Testing
The project employs a dual-layered testing strategy to guarantee stability.
**Run Unit Tests (Jest)**
Tests the raw mathematical dispatch logic, ensuring the `calculateEstimatedSeconds` formula correctly handles distances and door operation penalties.
```bash
npm test
```
**Run End-to-End Tests (Cypress)**
Simulates a real user interacting with the UI, clicking call buttons, adding buildings, and verifying DOM updates.
```bash
npx cypress run
# Or to open the interactive UI:
npx cypress open
```
---