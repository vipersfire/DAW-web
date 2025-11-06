# Web DAW - Digital Audio Workstation

A professional web-based Digital Audio Workstation (DAW) for editing audio online, built with modern web technologies.

## Features

- 🎵 **Audio File Management**: Upload, organize, and manage audio files in projects
- 📊 **Waveform Visualization**: View audio waveforms using WaveSurfer.js
- ▶️ **Playback Controls**: Play, pause, stop, and control audio playback
- 🔊 **Volume Control**: Adjust volume levels for each audio file
- 📁 **Project Organization**: Create and manage multiple audio projects
- 💾 **File Operations**: Full CRUD operations (Create, Read, Update, Delete)

## Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling framework
- **WaveSurfer.js** - Audio waveform visualization
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **PostgreSQL** - Database
- **Sequelize** - ORM
- **Multer** - File upload handling

## Project Structure

```
DAW-web/
├── backend/               # Backend API server
│   ├── src/
│   │   ├── config/       # Configuration files
│   │   ├── controllers/  # Route controllers
│   │   ├── middleware/   # Express middleware
│   │   ├── models/       # Sequelize models
│   │   ├── routes/       # API routes
│   │   └── index.ts      # Server entry point
│   ├── uploads/          # Uploaded audio files
│   └── package.json
│
└── frontend/             # React frontend
    ├── src/
    │   ├── components/   # React components
    │   ├── services/     # API service layer
    │   ├── types/        # TypeScript types
    │   └── App.tsx       # Main component
    └── package.json
```

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd DAW-web
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and configure your PostgreSQL credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=daw_database
# DB_USER=postgres
# DB_PASSWORD=your_password
```

### 3. Database Setup

Create a PostgreSQL database:

```bash
createdb daw_database
```

Or using psql:

```sql
CREATE DATABASE daw_database;
```

The database tables will be created automatically when you start the server.

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file (optional - defaults to localhost:3000)
cp .env.example .env
```

## Running the Application

### Start the Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:3000`

### Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Projects

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Audio Files

- `POST /api/audio-files/upload` - Upload audio file
- `GET /api/audio-files/project/:projectId` - Get all audio files for a project
- `GET /api/audio-files/:id` - Get audio file by ID
- `GET /api/audio-files/:id/download` - Download/stream audio file
- `PUT /api/audio-files/:id` - Update audio file metadata
- `DELETE /api/audio-files/:id` - Delete audio file

## Usage

1. **Create a Project**: Click "New Project" to create a new audio project
2. **Upload Audio**: Select a project and upload audio files (supports MP3, WAV, OGG, FLAC, etc.)
3. **View Waveform**: Click on an uploaded file to view its waveform
4. **Play Audio**: Use the playback controls to play, pause, or stop audio
5. **Adjust Volume**: Use the volume slider to control playback volume
6. **Delete Files**: Remove unwanted audio files or projects

## Development

### Backend Development

```bash
cd backend
npm run dev  # Runs with nodemon for auto-reload
```

### Frontend Development

```bash
cd frontend
npm run dev  # Runs with Vite HMR
```

### Build for Production

Backend:
```bash
cd backend
npm run build
npm start
```

Frontend:
```bash
cd frontend
npm run build
npm run preview
```

## Supported Audio Formats

- MP3
- WAV
- OGG
- FLAC
- WebM
- MP4 (audio)

## Future Enhancements

- [ ] Audio trimming and cutting
- [ ] Audio effects (reverb, echo, compression)
- [ ] Multi-track editing
- [ ] Export edited audio
- [ ] Collaborative editing
- [ ] Real-time collaboration
- [ ] Audio normalization
- [ ] Fade in/out effects

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Support

For issues and questions, please open an issue on the GitHub repository.
