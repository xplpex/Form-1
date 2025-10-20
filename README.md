# Student Registration System (HTML + JavaScript)

A simple CRUD application to register students, built with plain HTML and JavaScript. Includes reports using array methods and is containerized with Docker (Nginx).

## Features
- Form with fields: `Name`, `Age`, `Course (JavaScript/Python/Java)`, `Final Grade`
- Create, edit, and delete students (stored in-memory)
- Dynamic table rendering
- Class `Aluno` with methods: `isAprovado()` and `toString()`
- Event handling with `addEventListener`, anonymous functions and arrow functions
- Reports using `filter`, `map`, `reduce`, `sort`:
  - Approved students (grade >= 7)
  - Average of final grades
  - Average of ages
  - Names sorted alphabetically
  - Count students by course

## Project Structure
```
├── index.html
├── js/
│   └── script.js
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Running Locally
- Open `index.html` directly in your browser, or
- Start a simple server from the project root:
  ```bash
  python -m http.server 8000
  # Visit http://localhost:8000
  ```

## Docker
### Using Docker Compose (recommended)
```bash
docker-compose up -d
# Visit http://localhost:8080
```

### Manual Docker build
```bash
docker build -t student-crud .
docker run -d -p 8080:80 --name student-crud-container student-crud
```

### Stop containers
```bash
docker-compose down
# or
docker stop student-crud-container && docker rm student-crud-container
```

## Git & Push
This project includes a `.gitignore` for common artifacts. To initialize and push:
```bash
git init
git add .
git commit -m "Initial commit: Student CRUD app"
git branch -M main
# Set your remote (replace with your repository URL)
# git remote add origin https://github.com/<your-username>/<your-repo>.git
# git push -u origin main
```

## Notes
- Data is stored in-memory and resets on refresh.
- Uncomment the last line in `js/script.js` to load sample data.