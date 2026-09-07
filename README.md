# Odin CV App

A React and Vite application for creating and exporting a curriculum vitae.

## Features

- Edit general information, including contact details and a profile summary.
- Add, edit, expand, and remove educational and work experience entries.
- Manage technical skills and additional information sections.
- Preview the CV while editing.
- Export the completed CV as a PDF.

## Tech Stack

- React
- Vite
- jsPDF
- Material Design Icons

## Getting Started

### Prerequisites

- Node.js and npm

### Installation

From the repository root, move into the application directory and install the dependencies:

```bash
cd cv-app
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

Run these commands from the `cv-app` directory:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload. |
| `npm run build` | Create a production build in `dist`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Deployment

The project includes a `netlify.toml` configuration. Netlify uses `cv-app` as the base directory, runs `npm ci && npm run build`, and publishes the resulting `cv-app/dist` directory.

## Project Structure

```text
.
├── cv-app/
│   ├── src/
│   │   ├── components/   # Form and CV preview components
│   │   ├── App.jsx        # Main application state and layout
│   │   └── mockData.json  # Initial CV data
│   ├── package.json
│   └── vite.config.js
├── netlify.toml
└── README.md
```