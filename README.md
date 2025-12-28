# Full Stack SSO Web Application

This project demonstrates a full-stack web application with Single Sign-On (SSO) implementation using Auth0. It showcases experience in:

- Cloud computing platforms (AWS)
- Full stack web application development (React frontend, Python Flask backend)
- Proficiency in Python
- Knowledge of distributed systems
- DevOps tools and practices (CI/CD, Infrastructure as Code with Terraform)
- Software testing methodologies (unit testing, integration testing)
- UI/UX design tools (responsive design)
- Implementing responsive web design
- Implementing SSO in a web app

## Technologies Used

- **Frontend**: React, TypeScript, Vite
- **Backend**: Python, Flask
- **SSO**: Auth0
- **Testing**: Vitest, Pytest
- **Deployment**: Docker, Docker Compose
- **CI/CD**: GitHub Actions
- **IaC**: Terraform (AWS)

## Setup

1. **Set up Auth0:**
   - Go to [Auth0](https://auth0.com) and create an account
   - Create a new application (Single Page Application)
   - In Application Settings:
     - Allowed Callback URLs: `http://localhost:5173, http://localhost:5174`
     - Allowed Logout URLs: `http://localhost:5173, http://localhost:5174`
     - Allowed Web Origins: `http://localhost:5173, http://localhost:5174`
   - Create an API:
     - Identifier: `your-api-identifier` (e.g., `https://api.example.com`)
     - Signing Algorithm: RS256
   - Update `.env.local` and `.env` with your Auth0 domain, client ID, and API identifier

2. **Install dependencies:**
   - Frontend: `npm install`
   - Backend: `cd backend && pip install -r requirements.txt`

3. **Run the application:**
   - Frontend: `npm run dev` (runs on http://localhost:5174)
   - Backend: `cd backend && python run.py` (runs on http://localhost:5000)
   - Or use Docker: `docker-compose up`

## Testing

- Frontend: `npm test`
- Backend: `cd backend && python -m pytest`

## Deployment

- Build Docker images: `docker-compose build`
- Deploy to AWS using Terraform: `cd terraform && terraform apply`

## Features

- Responsive web design
- SSO authentication with Auth0 (or demo mode if not configured)
- Protected routes
- Unit and integration tests
- CI/CD pipeline
- Infrastructure as Code

## Demo Mode

If Auth0 is not configured (default), the app runs in demo mode with mock authentication. Click "Login" to simulate authentication and access the profile page.
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
