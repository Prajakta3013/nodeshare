# PCCM (Patient Care and Case Management)

A Django-based web application for patient care and case management, specifically designed for medical institutions to manage patient information, clinical examinations, and case summaries.

## Features

- Patient registration and information management
- Clinical examination tracking
- Case summary management
- User authentication and authorization
- PostgreSQL database integration
- Responsive web interface

## Prerequisites

Before running this application, make sure you have the following installed:

- **Python 3.8+**
- **PostgreSQL 15+** (or Docker for containerized setup)
- **pip** (Python package installer)
- **Git** (for cloning the repository)

## Installation

### Option 1: Local Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/divyesh1313/PCCM
   cd PCCM
   ```

2. **Create and activate a virtual environment**
   ```bash
   # On Windows
   python -m venv .venv
   .venv\Scripts\activate

   # On macOS/Linux
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up PostgreSQL database**
   
   **Option A: Using Docker (Recommended)**
   ```bash
   docker-compose up -d postgres
   ```
   
   **Option B: Local PostgreSQL installation**
   - Install PostgreSQL on your system
   - Create a database named `testd_b`
   - Create a user `postgres` with password `admin123`
   - Or update the database settings in `PCCM/settings.py`

5. **Run database migrations**
   ```bash
   python manage.py migrate
   ```

6. **Run the development server**
   ```bash
   python manage.py runserver
   ```

7. **Access the application**
   - Open your browser and go to `http://127.0.0.1:8000`
   - The admin interface is available at `http://127.0.0.1:8000/admin`


## Project Structure

```
PCCM/
├── PCCM/                 # Django project settings
│   ├── settings.py       # Project configuration
│   ├── urls.py          # Main URL routing
│   └── wsgi.py          # WSGI application
├── pccm_website/        # Main Django app
│   ├── models.py        # Database models
│   ├── views.py         # View functions
│   ├── urls.py          # App URL routing
│   ├── forms.py         # Form definitions
│   ├── admin.py         # Admin interface
│   ├── static/          # Static files (CSS, JS)
│   └── templates/       # HTML templates
├── manage.py            # Django management script
├── requirements.txt     # Python dependencies
├── docker-compose.yaml  # Docker services configuration
└── README.md           # This file
```

## Database Configuration

The application uses PostgreSQL as the database. The default configuration is:

- **Database Name**: `testd_b`
- **Username**: `postgres`
- **Password**: `admin123`
- **Host**: `localhost`
- **Port**: `5432` (or `5433` when using Docker)

You can modify these settings in `PCCM/settings.py` if needed.

## Key Models

- **PatientBasicInfo**: Core patient information
- **PatientInformationHistory**: Patient medical history
- **ClinicalExamination**: Clinical examination records
- **CaseSummary**: Case summary and treatment details