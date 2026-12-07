
# StudySync AI - Web Edition

## Project Description

StudySync AI is a full-stack web application designed
to help students organize their study materials and
prepare for exams using artificial intelligence.

Students can create accounts, organize courses, save
notes, generate study guides, take AI-generated quizzes,
and track their quiz scores.

## Features

- User signup and login
- Secure password hashing
- Personal student dashboard
- Add and delete courses
- Save and delete study materials
- Generate AI study guides
- Generate multiple-choice quizzes
- Grade quizzes automatically
- Save previously generated AI content
- Track quiz scores
- Sign out

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express

### Database
- PostgreSQL hosted by Neon

### Artificial Intelligence
- Google Gemini API

### Authentication
- bcryptjs
- JSON Web Tokens
- HTTP-only cookies

## How to Run the Project

1. Install Node.js version 20 or newer.
2. Open the project folder in VS Code.
3. Open Terminal.
4. Run npm install.
5. Set up a PostgreSQL database.
6. Add DATABASE_URL to the .env file.
7. Add JWT_SECRET to the .env file.
8. Add GEMINI_API_KEY to the .env file.
9. Set GEMINI_MODEL to an available Gemini model.
10. Run npm start.
11. Open http://localhost:3000 in a browser.

### Users
- id
- username
- email
- password_hash

### Courses
- id
- user_id
- name
- created_at

### Materials
- id
- user_id
- course_id
- title
- notes
- created_at

### AI Results
- id
- user_id
- material_id
- kind
- content
- created_at

### Quiz Scores
- id
- user_id
- material_id
- correct
- total
- created_at

## Gemini API

StudySync AI uses Google's Gemini API.

The server sends saved study notes to Gemini and
requests a study guide or a multiple-choice quiz.

Study guides are displayed with formatted headings,
bold text, paragraphs, and lists.

Quiz responses are parsed from JSON and checked to
make sure they contain questions, choices, correct
answers, and explanations.

## Test Account

Username: test
Password: test

The test account is for instructor evaluation only.

To create the test account, run:

npm run seed-test

The database tables must already exist before running
this command.

## Meaningfulness

StudySync AI offers students more than a basic
AI chatbot.

Students can:
- Organize their study materials by course
- Create study guides from their own notes
- Test themselves using generated quizzes
- Review previous AI content
- Track quiz scores over time

The application combines organization, AI assistance,
practice quizzes, and saved progress in one location.

## Deployment

The application requires a Node.js hosting service
and a PostgreSQL database.

GitHub Repository:
ADD YOUR GITHUB REPOSITORY URL HERE

Deployed Application:
ADD YOUR LIVE WEBSITE URL HERE

## Important Notes

The app uses AI-generated information, which may
occasionally be inaccurate.

Users should review generated study materials for
accuracy.

The .env file must not be uploaded to GitHub.
