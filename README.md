# CelestiaLog

**Track your nightly skywatching with ease.**

A full-stack astronomy logging web application that allows users to record and manage their celestial observations. Built with NodeJS, Express, Prisma, and MongoDB.

## Features

- 📝 **Log Observations** - Record astronomical objects with detailed information
- 🌌 **Object Types** - Track Asteroids, Comets, Galaxies, Moons, Planets, and Stars
- 📍 **Location Tracking** - Record where you made each observation
- 📅 **Date & Time** - Log when you observed each celestial object
- ✏️ **Edit & Delete** - Update or remove observations as needed
- 🎨 **Dark UI** - Cosmic-themed interface with custom background
- 🔄 **Real-time Updates** - Changes reflect immediately in the timeline

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime for server-side execution
- **Express** - Web application framework for handling HTTP requests and routing
- **Prisma ORM** - Type-safe database client for interacting with MongoDB
- **MongoDB** - NoSQL database for storing observation data
- **dotenv** - Environment variable management for secure configuration

### Frontend
- **HTML5** - Semantic markup structure
- **CSS3** - Custom styling with responsive design
- **Vanilla JavaScript** - Client-side interactivity and API communication

## How the Technologies Work Together

### Node.js & Express
- **Node.js** provides the runtime environment for executing JavaScript on the server
- **Express** handles routing and middleware, serving the frontend and exposing RESTful API endpoints:
  - `GET /api/observations` - Fetch all observations
  - `POST /api/observations` - Create new observation
  - `PUT /api/observations/:id` - Update existing observation
  - `DELETE /api/observations/:id` - Delete observation

### Prisma
- Acts as a bridge between the Express server and MongoDB database
- Provides type-safe database queries using the Prisma Client
- Manages the database schema through `prisma/schema.prisma`
- Handles data validation and relationships
- Operations used:
  - `prisma.observation.findMany()` - Retrieve all observations
  - `prisma.observation.create()` - Create new observations
  - `prisma.observation.update()` - Update existing observations
  - `prisma.observation.delete()` - Delete observations

### MongoDB
- Stores observation data in a flexible document-based structure
- Hosted on MongoDB Atlas cloud platform
- Each observation is stored as a document with fields:
  - `astronomicalObject` - Name of the celestial object
  - `objectType` - Category (Asteroid, Comet, Galaxy, Moon, Planet, Star)
  - `notes` - User's observation notes (max 280 characters)
  - `location` - Where the observation was made
  - `date` - Date of observation
  - `time` - Time of observation
  - `createdAt` / `updatedAt` - Automatic timestamps
