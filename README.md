# 📚 StudyVault

<div align="center">

### Your Personal Academic Workspace

**Organize · Read · Understand · Revise**

StudyVault is a personal academic workspace designed to help students organize study materials, manage notes, read documents, track reading progress, and learn more effectively using AI-powered tools.

</div>

---

## 🚀 Overview

StudyVault brings your academic resources into one structured workspace. Organize material by semester, subject, and unit, access your saved files, continue reading from where you left off, and use AI to ask questions based on your study material.

With local-first storage, Google Drive integration, document viewers, and a Retrieval-Augmented Generation (RAG) study assistant, StudyVault makes studying and revision more organized and accessible.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 Dashboard | Overview of your workspace, subjects, recent files, reading activity, and focus timer. |
| 📚 Library | Browse, organize, and manage academic resources. |
| 📖 Subject Organization | Organize study material by semester, subject, and unit. |
| 📄 Document Viewer | Read supported documents directly inside the application. |
| 📍 Reading Progress | Track reading progress and resume from where you left off. |
| 🤖 RAG Doubt Solver | Ask questions and receive AI answers based on relevant study material. |
| 🧠 Semantic Retrieval | Generate embeddings and retrieve relevant document content. |
| ☁️ Google Drive Integration | Access and synchronize supported academic files with Google Drive. |
| 💾 Local-First Storage | Store study data locally using IndexedDB. |
| 🔄 Storage & Sync | Manage storage preferences, synchronization, backup, and restore. |
| 🔑 Personal Gemini API Key | Use your own Gemini API key in user-provider mode. |
| 🔎 OCR Support | Extract text from images for AI-powered study workflows. |
| 🧩 Multiple File Formats | Support for PDF, DOCX, PPTX, PPT, TXT, Markdown, CSV, and images. |
| 🐳 Docker Support | Run the frontend and backend together using Docker Compose. |

---

## 📸 Application Preview

<p align="center">
  <i>Explore the different sections of StudyVault</i>
</p>

### 🏠 Home — Dashboard

<p align="center">
  <img src="assets/home.png" alt="StudyVault Home Dashboard" width="95%">
</p>

Overview of your academic workspace, including subjects, recent files, reading activity, and quick access to study tools.

---

### 📚 Library

<p align="center">
  <img src="assets/library.png" alt="StudyVault Library" width="95%">
</p>

Browse, organize, and access your academic resources from a centralized library.

---

### 📖 Subjects

<p align="center">
  <img src="assets/subjects.png" alt="StudyVault Subjects" width="95%">
</p>

Organize study material using a structured academic hierarchy of semesters, subjects, and units.

---

### 🤖 RAG Doubt Solver

<p align="center">
  <img src="assets/rag.png" alt="StudyVault RAG Doubt Solver" width="95%">
</p>

Ask questions about your study material and receive contextual AI-generated answers using relevant document information.

---

### 💾 Storage & Sync

<p align="center">
  <img src="assets/Setting.png" alt="StudyVault Storage and Sync" width="95%">
</p>

Manage local storage, cloud integration, synchronization settings, vault backup and restore, and AI provider configuration.

---

## 🤖 AI Study Assistant

StudyVault integrates Gemini-powered AI capabilities to help students understand, analyze, and revise their study material.

### Retrieval-Augmented Generation (RAG)

The RAG workflow enables AI to retrieve relevant information from indexed study material before generating an answer.

```mermaid
flowchart TD
    A[Study Files] --> B[Document Processing]
    B --> C[Text Extraction]
    C --> D[Chunking]
    D --> E[Embedding Generation]
    E --> F[Local Vector Index]

    G[User Question] --> H[Relevant Context Retrieval]
    F --> H

    H --> I[Relevant Excerpts]
    I --> J[Gemini AI]
    G --> J
    J --> K[Contextual Answer]
```

### AI Workflow

1. Select and save study materials in your vault.
2. Build or refresh the study index.
3. Extract text from supported documents.
4. Split document content into chunks.
5. Generate embeddings for document content.
6. Retrieve relevant excerpts based on the user's question.
7. Send the question and relevant context to Gemini.
8. Receive a contextual response based on retrieved information.

### AI Provider Modes

| Provider Mode | Description |
|---|---|
| `studyVault` | Uses the configured backend AI integration. |
| `user` | Uses the user's own Gemini API key directly from the browser. |

In user mode, the Gemini API key is stored in session storage and is not sent to the StudyVault backend or included in vault backups. Session storage is not encrypted and is accessible to scripts running on the website.

### Supported Indexing Formats

- PDF
- DOCX
- PPTX
- TXT
- Markdown
- CSV
- Images using OCR

Legacy DOC and PPT formats may have limitations in extraction and rendering fidelity.

---

## 🛠️ Tech Stack

### Frontend

| Technology | Usage |
|---|---|
| React 19 | UI development |
| Vite | Development server and build tooling |
| Tailwind CSS 4 | Styling |
| React Router | Routing and navigation |
| Redux Toolkit | State management |
| Axios | HTTP communication |
| React PDF / PDF.js | PDF rendering |
| React Markdown | Markdown rendering |
| Tesseract.js | OCR and text recognition |
| Mammoth | DOCX processing |
| docx-preview | DOCX preview |
| PPTX Viewer | PPTX rendering |
| Motion | UI animations |

### Backend

| Technology | Usage |
|---|---|
| Node.js 22 | JavaScript runtime |
| Express 5 | Backend API framework |
| JWT | Authentication |
| Cookie Parser | Cookie handling |
| CORS | Cross-origin request configuration |
| dotenv | Environment configuration |
| Google OAuth 2.0 | Authentication |
| Gemini API | AI generation and embeddings |

### Storage & Services

| Service | Usage |
|---|---|
| IndexedDB | Local structured data and file storage |
| Google Drive | Cloud file access and synchronization |
| Google OAuth | Authentication |
| Google Gemini | AI generation and embedding services |

### DevOps

| Technology | Usage |
|---|---|
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| Multi-stage Docker Build | Optimized frontend image |
| Nginx | Frontend serving and API reverse proxy |
| Docker Health Checks | Container health monitoring |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    U[User / Browser]

    U --> FE[React Frontend Application]

    FE --> LOCAL[(IndexedDB)]
    FE --> GOOGLE[Google OAuth]
    FE --> DRIVE[Google Drive]

    FE --> NGINX[Nginx]
    NGINX -->|API Requests| API[Express Backend]

    API --> AUTH[Authentication Middleware]
    API --> AI[AI API Routes]

    AI --> GEMINI[Gemini API]

    FE --> PROCESS[Document Processing]
    PROCESS --> OCR[OCR / Text Extraction]
    OCR --> RAG[RAG Index & Retrieval]

    RAG --> GEMINI
```

---

## 📋 Prerequisites

| Tool | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | JavaScript runtime |
| [npm](https://www.npmjs.com/) | Package manager |
| [Git](https://git-scm.com/) | Version control |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Containerized deployment |
| Google Cloud Project | OAuth configuration |
| Gemini API Key | AI functionality |

Verify your installations:

```bash
node --version
npm --version
git --version
docker --version
docker compose version
```

---

# 🐳 Docker Deployment

StudyVault supports containerized deployment using Docker and Docker Compose. The frontend and backend can be built and started together using a single command.

## Docker Architecture

```mermaid
flowchart TD
    U[Browser] -->|Application Port| F[Frontend Container]
    F --> N[Nginx]
    N -->|/api Requests| B[Backend Container]
    B --> H[Health Check]
    B --> G[Google OAuth / Gemini]
```

### Docker Components

| Component | Description |
|---|---|
| Frontend Dockerfile | Multi-stage build using Node.js and Nginx |
| Backend Dockerfile | Node.js 22 Alpine container |
| Docker Compose | Builds and orchestrates frontend and backend |
| Nginx | Serves the frontend and reverse-proxies API requests |
| Health Check | Monitors backend availability |
| `depends_on` | Controls startup dependency on backend health |

## 1. Clone the Repository

```bash
git clone https://github.com/Badal-06/StudyVault
cd StudyVault
```

## 2. Configure Environment Variables

Create a `.env` file in the project root, alongside `docker-compose.yml`.

```env
NODE_ENV=production

APP_PORT=8080

FRONTEND_URL=http://localhost:8080
GOOGLE_REDIRECT_URI=http://localhost:8080

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

JWT_SECRET=replace-with-a-long-random-secret

GEMINI_API_KEY=your-gemini-api-key

RAG_PROVIDER_MODE=studyVault
```

## 3. Configure Google OAuth

In Google Cloud Console:

1. Create or select a Google Cloud project.
2. Enable the Google Drive API.
3. Configure the OAuth consent screen.
4. Create an OAuth 2.0 Web application credential.
5. Add the application origin under **Authorized JavaScript Origins**:

```text
http://localhost:8080
```

6. Configure the required redirect URI:

```text
http://localhost:8080
```

For a production deployment, replace localhost URLs with your deployed domain.

## 4. Build and Start the Application

Run from the project root:

```bash
docker compose up --build
```

Docker Compose will:

1. Build the backend image.
2. Build the frontend image.
3. Start the backend container.
4. Wait for the backend health check.
5. Start the frontend container.
6. Expose the application through the configured host port.

## 5. Access StudyVault

Open your browser:

```text
http://localhost:8080
```

## 6. Run in Detached Mode

To run the containers in the background:

```bash
docker compose up --build -d
```

## 7. Stop the Application

```bash
docker compose down
```

## 8. Rebuild After Changes

```bash
docker compose up --build
```

### Docker Commands

| Command | Description |
|---|---|
| `docker compose up` | Start the application |
| `docker compose up --build` | Build and start services |
| `docker compose up -d` | Start in detached mode |
| `docker compose down` | Stop and remove containers |
| `docker compose logs` | View container logs |
| `docker compose logs -f` | Follow logs in real time |
| `docker compose ps` | View running containers |
| `docker compose restart` | Restart services |

---

# 💻 Local Development Setup

Docker is the recommended way to run the complete application. You can also run the frontend and backend independently during development.

## Prerequisites

- Node.js 22 or compatible version
- npm
- Google Cloud OAuth credentials
- Gemini API key (for server provider mode)

## 1. Clone the Repository

```bash
git clone https://github.com/Badal-06/StudyVault
cd StudyVault
```

## 2. Backend Setup

Navigate to the backend:

```bash
cd backend
npm install
```

Create `backend/.env` using `backend/.env.example`.

Example:

```env
PORT=3000

FRONTEND_URL=http://localhost:5173

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:5173

JWT_SECRET=replace-with-a-long-random-secret

GEMINI_API_KEY=your-gemini-api-key

RAG_PROVIDER_MODE=studyVault
```

Start the backend development server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:3000
```

## 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env` using `frontend/.env.example`.

Example:

```env
VITE_API_URL=http://localhost:3000/api
VITE_RAG_PROVIDER_MODE=studyVault
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## ⚙️ Environment Variables

### Backend Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `FRONTEND_URL` | Frontend origin allowed by CORS |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret |
| `GOOGLE_REDIRECT_URI` | Google OAuth redirect URI |
| `JWT_SECRET` | Secret used for JWT authentication |
| `GEMINI_API_KEY` | Server-side Gemini API key |
| `RAG_PROVIDER_MODE` | AI provider configuration mode |

### Frontend Variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |
| `VITE_RAG_PROVIDER_MODE` | Frontend AI provider mode |

> Never commit `.env` files containing actual credentials, API keys, or secrets.

---

## 📁 Project Structure

```text
StudyVault/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── Dockerfile
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── stores/
│   │   ├── services/
│   │   ├── config/
│   │   ├── utils/
│   │   └── assets/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── .env.example
│   └── package.json
│
├── docs/
│   └── screenshots/
│       ├── home.png
│       ├── library.png
│       ├── subjects.png
│       ├── rag-doubt-solver.png
│       └── storage-sync.png
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## 🌐 API Overview

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/healthz` | Checks backend health |

### Google Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/google/code` | Exchanges Google authorization code |
| `GET` | `/api/google/me` | Retrieves authenticated user information |

### AI Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/ai/embeddings` | Generates embeddings |
| `POST` | `/api/ai/chat` | Generates AI chat response |

AI endpoints are protected by authentication middleware.

---

## 📄 Document Viewer

StudyVault supports reading and viewing multiple document formats directly inside the application.

| Format | Viewer | Functionality |
|---|---|---|
| PDF | React PDF / PDF.js | Document rendering and page navigation |
| DOCX | docx-preview | Document rendering |
| PPTX | PPTX viewer | Slide rendering and navigation |
| PPT | Legacy PPT viewer | Presentation viewing |
| Images | Browser image viewer | Image viewing and supported controls |

Reading progress can be tracked for supported document workflows, allowing users to resume from their previous reading position.

---

## 💾 Storage & Sync

StudyVault provides tools for managing local study resources and supported cloud workflows.

### Features

- Local storage usage overview.
- Google Drive integration.
- File synchronization workflows.
- Default storage destination settings.
- Vault backup and restore.
- Dashboard preferences.
- Gemini provider configuration.
- Personal API key setup in user-provider mode.

### Local Storage

StudyVault uses IndexedDB for browser-side structured data and local file storage.

### Google Drive

Google Drive integration provides cloud file access and supported synchronization workflows.

---

## 🧪 Testing & Build

### Frontend Lint

```bash
cd frontend
npm run lint
```

### Frontend Production Build

```bash
cd frontend
npm run build
```

### Backend

```bash
cd backend
npm test
```

---

## 🔐 Security Considerations

- Never commit `.env` files or real credentials.
- Keep OAuth client secrets on the backend.
- Use a strong, randomly generated `JWT_SECRET`.
- Configure Google OAuth authorized origins and redirect URIs correctly.
- Use HTTPS for public deployments.
- Restrict CORS to trusted origins.
- Protect backend endpoints with authentication middleware.
- Browser API keys are not secure secrets.
- User-provided Gemini keys are stored in session storage and are not encrypted.
- Review Gemini API quota and restrictions before using AI features.

---

## 🗺️ Roadmap

- [x] Academic resource organization
- [x] Document viewing
- [x] Local-first storage
- [x] Google OAuth integration
- [x] Google Drive workflows
- [x] Reading progress tracking
- [x] AI-powered RAG doubt solving
- [x] Personal Gemini API key mode
- [x] Docker containerization
- [x] Docker Compose orchestration
- [x] Nginx reverse proxy
- [ ] Add application screenshots
- [ ] Improve document management experience
- [ ] Expand study-focused AI tools
- [ ] Enhance mobile responsiveness

<!-- ---

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

## 👨‍💻 Author

<div align="center">

### Nevid Alam

**B.Tech — Computer Science Engineering**  
Artificial Intelligence & Machine Learning

[![GitHub](https://img.shields.io/badge/GitHub-Nevid--786-181717?style=for-the-badge&logo=github)](https://github.com/Nevid-786)

</div>

---

<div align="center">

**Built with ❤️ to make studying smarter and more organized.**

⭐ If you find StudyVault useful, consider starring the repository!

</div> -->