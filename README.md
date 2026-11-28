# Sustainify 🌱

An AI-powered sustainability mobile application that helps users develop environmentally responsible habits, track personal goals, and make more informed everyday choices.

## Overview

Sustainify combines sustainability education, goal management, AI-assisted guidance, and barcode-based environmental awareness in a single mobile application.

## Features

- **Dashboard:** View goal progress and discover sustainability tips retrieved from Appwrite.
- **Goal management:** Select predefined goals by category, customize details, create goals, update their status, and delete them.
- **Progress tracking:** Monitor Started, In Progress, Completed, and Skipped goals.
- **EcoBot:** Ask sustainability questions through a chatbot integrated with an Appwrite Cloud Function designed to provide OpenAI-powered assistance.
- **EcoScan:** Scan product barcodes, retrieve product information from Open Food Facts, and display available CO₂ information and environmental grades.
- **Product alternatives:** Explore predefined alternatives suggested through product-name matching.
- **User accounts:** Register, log in, and manage personal goals using Appwrite authentication and document-level permissions.
- **Real-time updates:** Use Appwrite subscriptions to synchronize goal creation and deletion.

## Screenshots

| Dashboard | Goal Tracking | EcoBot | EcoScan |
| :---: | :---: | :---: | :---: |
| ![Dashboard](screenshots/dashboard.png) | ![Goals](screenshots/goals.png) | ![EcoBot](screenshots/ecobot.png) | ![EcoScan](screenshots/ecoscan.png) |

## System Architecture

![System Architecture](docs/system-architecture.svg)

## Demo Video

https://www.youtube.com/shorts/mwq3v43NwpE

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native 0.81.4 | Mobile application development |
| React 19.1 | User interface and state management |
| Expo SDK 54 | Mobile development framework |
| Expo Router 6 | File-based navigation |
| JavaScript and TypeScript | Application and component development |
| Appwrite | Authentication, database, subscriptions, and cloud functions |
| OpenAI | Intended AI chatbot integration through Appwrite |
| Expo Camera | Barcode scanning |
| Open Food Facts API | Product and environmental information |

## Architecture

```mermaid
flowchart TD
    A[React Native / Expo App] --> B[Dashboard and Goals]
    A --> C[EcoBot]
    A --> D[EcoScan]
    A --> E[Authentication]
    B --> F[Appwrite Database]
    E --> G[Appwrite Account]
    C --> H[Appwrite Cloud Function]
    H --> I[AI Service]
    D --> J[Expo Camera]
    D --> K[Open Food Facts API]
    D --> L[Predefined Product Alternatives]
```

## Project Structure

```text
Sustainify/
├── app/
│   ├── (auth)/          # Login and registration
│   ├── (dashboard)/
│   │   ├── (goals)/     # Goal list and details
│   │   ├── (tabs)/      # Dashboard, goal creation, profile
│   │   ├── CO2Scanner.jsx
│   │   └── chat.jsx
│   ├── _layout.jsx
│   └── index.jsx
├── assets/              # Images and icons
├── components/          # Reusable themed UI and auth guards
├── constants/           # Theme colors
├── contexts/            # User, goal and tip state
├── hooks/               # Custom React hooks
├── lib/appwrite.js      # Appwrite client and chatbot integration
├── app.json
└── package.json
```

## Getting Started

Install Node.js and npm, clone or download this repository, and open its root directory.

```bash
npm ci
npm start
```

Use an Expo-compatible device or development build. Camera functionality requires camera permissions and a compatible device.

### Backend Configuration

A working Appwrite backend is required for authentication, goals, tips, and EcoBot.

- Configure your Appwrite endpoint, project and platform in `lib/appwrite.js`.
- Create collections for personal goals and sustainability tips/goal templates, matching the fields used in `GoalsContext.jsx`, `TipsContext.jsx`, and `create.jsx`.
- Update the database and collection IDs in the relevant source files.
- Configure appropriate collection and document permissions.
- Deploy a compatible chatbot function that accepts a JSON message and returns the response expected by the client; update its function ID in `lib/appwrite.js`.
- Keep AI API credentials in server-side function secrets, never in the mobile client.

The original backend function implementation and database seed data are not included in this repository snapshot. Additional configuration is necessary to reproduce the complete application independently.

## Recognition

- National STEM Festival Finalist — Grade 10
- Congressional App Challenge submission

## Limitations

- Product environmental information depends on Open Food Facts coverage.
- Carbon values and units require validation before quantitative comparisons.
- Alternative recommendations are predefined, not dynamically verified product comparisons.
- Goal impact percentages are informational, not measured emissions reductions.
- AI-generated guidance may be inaccurate and should be independently verified.

## Future Enhancements

- Expand product coverage and validate carbon-footprint estimates.
- Improve recommendation matching and progress visualization.
- Add reproducible backend setup instructions and automated tests.

## Author

Karthik Arumugam

Developed as an independent mobile application project exploring software development, artificial intelligence, and environmental sustainability.
