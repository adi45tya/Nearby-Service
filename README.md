# NearbyFinder — Next.js (App Router, JSX) -> Fontend 

A modern responsive Nearby Services Finder built with *Next.js 14 (App Router), **JSX, and **Tailwind CSS*. Includes a public home page with an interactive OpenStreetMap (Leaflet) view, a nearby search by coordinates, a paginated service catalog, and a full admin suite (login, dashboard, add service, manage services).

## Tech Stack

- Next.js 14 (App Router)
- React 18 (JSX, no TypeScript)
- Tailwind CSS 3 (custom teal + coral palette in tailwind.config.js / globals.css)
- Leaflet + react-leaflet (loaded client-side only)
- lucide-react icons, recharts


## Frontend Folder Structure

frontend/
├── app/
│   ├── layout.js                     # Root layout (global CSS, fonts)
│   ├── page.js                       # Home page — search, filters, stats, map
│   ├── globals.css                   # Tailwind + Leaflet CSS + design tokens
│   ├── components/
│   │   ├── servicemap.jsx            # Leaflet map wrapper (dynamic, ssr:false)
│   │   └── sidebar.jsx               # Admin sidebar navigation
│   ├── lib/
│   │   └── services-data.js          # Mock services data + haversineKm util
│   ├── search/
│   │   └── page.jsx                  # Nearby search by lat/lng + radius
│   ├── services/
│   │   └── page.jsx                  # Paginated public service catalog
│   └── admin/
│       ├── login/page.jsx            # Admin login
│       ├── dashboard/page.jsx        # Stats + category distribution
│       ├── addservices/page.jsx      # Add service (click-on-map coords)
│       └── manageservices/page.jsx   # Table with view/edit/delete + confirm
├── public/                           # Static assets
├── tailwind.config.js                # Custom color palette (brand/accent/ink…)
├── postcss.config.js
├── next.config.js                    # pageExtensions: ['jsx','js']
├── jsconfig.json                     # Path aliases (@/...)
├── package.json
└── README.md

## Routes

- `/`                          — Home (map + service list)
- `/search`                    — Geolocation radius search
- `/services`                  — Public service catalog
- `/admin/login`               — Admin sign in
- `/admin/dashboard`           — Admin dashboard
- `/admin/addservices`         — Add a new service
- `/admin/manageservices`      — Manage / delete services


## Prerequisites

- Node.js 18.17+ (Node 20 LTS recommended)
- npm 9+ (or yarn / pnpm)


## Run Locally

# Open Terminal

cd frontend

# 2. Install dependencies
npm install

# 3. Start the dev server (http://localhost:3000)
npm run dev

<!------------------------------------------------------------------------------------------->


# Backend Setup and Configuration 

there is a authorize lock when you open the swagger using localhost/8000/docs in the right corner 
first open the authorize lock then use username and password of admin no morer field require
when its open you can test your all APIs

# Install Python

1.Install Python 3.11 using:

2.winget install Python.Python.3.11

# Initialize FastAPI Environment

1.Navigate to the backend folder->

 - cd backend

2.Create a virtual environment

- python -m venv venv

3.Activate the virtual environment

- venv\Scripts\activate

4.if you get my path in backend then use command - deactivate then again - venv\Scripts\activate

# Install Required Dependencies

nstall all required packages:

pip install fastapi uvicorn sqlalchemy psycopg2-binary
pip install geoalchemy2
pip install python-jose[cryptography]
pip install passlib[bcrypt]
pip install python-multipart
pip install python-dotenv
pip install bcrypt==4.0.1
pip install shapely

Generate requirements file:

pip freeze > requirements.txt

# Created Project Structure

backend/
│
├── app/
│   │
│   ├── auth/
│   │   ├── jwt_handler.py
│   │   ├── auth_router.py
│   │   └── auth_dependency.py
│   │
│   ├── models/
│   │   ├── admin.py
│   │   └── service.py
│   │
│   ├── schemas/
│   │   ├── admin_schema.py
│   │   └── service_schema.py
│   │
│   ├── routers/
│   │   └── service_router.py
│   │
│   ├── config.py
│   ├── database.py
│   └── main.py
│
├── .env
├── requirements.txt
└── README.md

# Database Setup

1. Create PostgreSQL database

- CREATE DATABASE nearby_services;

2. Enable PostGIS

- CREATE EXTENSION postgis;

3. If PostGIS is not installed:

- Check PostgreSQL Version:

- SELECT version();

# Database Username & Password

before run the code please insure that your database username & password is correct 
for this pls check config.py file

# Database tables & Query
SELECT * FROM services;
SELECT * FROM admins;

-- Nearby services within 5 KM
SELECT *
FROM services
WHERE ST_DWithin(
    location::geography,
    ST_SetSRID(
        ST_MakePoint(73.8567,18.5204),
        4326
    )::geography,
    5000
);

# Install PostGIS

1.Open Stack Builder

2.Select PostgreSQL 16 (x64)

3.Click Next

4.Select Spatial Extensions

5.Select:
- PostGIS 3.5 Bundle for PostgreSQL 16 (x64)

6.Complete installation

# Create Core Files

Create:

1.config.py
2.database.py
3.main.py

Create .env file and configure database credentials.

# Service Module

Create Model

File:

app/models/service.py

Fields:

id
name
category
location (POINT)
rating
created_at

Location uses PostGIS POINT data type to store latitude and longitude.

# Create Schema

File:

app/schemas/service_schema.py

Create:

.Create Schema
.Update Schema
.Response Schema

# Create Router

File:

app/routers/service_router.py

Implement APIs:

.GET Services
.POST Service
.PUT Service
.DELETE Service
.Nearby Search API -using PostGIS

Register router in main.py.

Add database dependency in database.py.


# Nearby Search API

Endpoint:

GET /services/nearby

Parameters:

latitude = 18.5204
longitude = 73.8567
radius = 5000

Note:

5000 meters = 5 KM

Use:

from sqlalchemy import text

for PostGIS distance queries.

# Admin Authentication

Admin Credentials:
Username: Kalpesh
Password: admin123

 if these username n password is not valid then you have to create this in swagger -localhost/8000/docs 
 then go to the create-admin 

Create Files:

.Model
.app/models/admin.py
.Authentication
.app/auth/jwt_handler.py
.app/auth/auth_router.py
.app/auth/auth_dependency.py

Register authentication routes in main.py.

# JWT Authentication

Use:

from fastapi.security import OAuth2PasswordRequestForm

inside auth_router.py.

Protect APIs using:

admin = Depends(get_current_admin)

Enable this dependency in service routes for authorization.

# Additional Changes

Installed:

pip install shapely

Updated:

GET /service/{id}

to fetch data directly from database using service ID.

# Verify Swagger

Swagger URL:

http://localhost:8000/docs


# Run Backend

*Activate virtual environment ->

 - venv\Scripts\activate (Use this command for run backend folder)

*Run FastAPI server

- python -m uvicorn app.main:app --reload (Use this command for run backend folder)

# Frontend-Backend Integration

*Install Axios:

- npm install axios

*Configure CORS

- In main.py:

- Enable CORS middleware
- Add frontend localhost URL

# Create API Service

Create:

frontend/lib/api.js

This file will handle all frontend-backend API communication.
