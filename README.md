# AIDCG-Frontend(aidcg-ui)

A comprehensive and responsive frontend application for the aidcg built with ReactJS TypeScript + Vite. This project provides the user interface to interact with backend services, showcasing modern web development practices with robust CI/CD pipelines and containerized deployments.

## Table of Contents

- [Deployment Environments](#deployment-environments)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Local Development Setup](#local-development-setup)


## Deployment Environments

The project supports a multi-environment deployment strategy to ensure smooth transitions between development stages. Environments typically include:

```
Development → Engineering
               ↙        ↘
            Demo        Test → Production

```

Each environment has its own isolated infrastructure, database, and configuration settings to ensure proper testing and deployment validation before promoting to higher environments.

## Project Structure


Below is the actual file structure for the frontend application:

```
aidcg-frontend/
├── node_modules                  	# auto created for node modules
├── public                        	# having static assets directly copy into build
├── src                           	# main app source code here/
│   ├── app/                       	# App file placed here/
│   │   ├── app.jsx
│   │   └── main.tsx
│   ├── assets/                     # All static files images, fount, icon/
│   │   ├── images/
│   │   └── styles/
│   ├── core/                       # Core files/
│   │   ├── api/                    # Axios/fetch client, interceptors
│   │   ├── config/                 # app level config
│   │   ├── redux/                  # Global state management and routing setup for app
│   │   ├── routes/                 # App routing mentioned here
│   │   └── utils                   # Generic helpers for application
│   ├── modules/                  	# app modules /
│   │   ├── moduleA/
│   │   │   ├── components/
│   │   │   │   ├── Login.tsx
│   │   │   │   └── Avatar.tsx
│   │   │   ├── pages/
│   │   │   │   ├── Home.tsx
│   │   │   │   ├── Users.tsx
│   │   │   │   └── Reports.tsx
│   │   │   ├── services/
│   │   │   │   ├── userService.ts
│   │   │   │   └── reportService.ts
│   │   │   └── utils/
│   │   └── modulesB/
│   └── shared/                  	# folder having common files throug out applications/
│       ├── constants/
│       ├── hooks/
│       └── types/
├── test/                      		# files related to writing  test cases/
│   ├── core/
│   ├── module/
│   └── shared/
├── .env                      		# create env variables here
├── eslint.config.js
├── index.html                		# App landing file 
├── jest.config.js
├── package.json
├── tsconfig.json
└── vite.config.json
```

## Installation

### Prerequisites

- Node.js v22.21.0
- npm 10.9.4
- React 19.1.1
- Git



## Local Development Setup

1. **Clone the repository**
	(While creating clone use https link and if it is asking you username then for password use your access token.)

   ```bash
   git clone <frontend-repository-url> 
   cd aidcg-ui
   ```
2. **Install dependencies**

  Run the following command in the project root directory:
  ```bash
   npm install
   ```

3. **Run the development server**

   Start the React app locally:
  ```bash
   npm run dev
   ```

4. **Access the app**

   Open your browser and navigate to:
   http://localhost:5173
  
