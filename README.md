# StudySync AI - Web Edition

## Project Description

StudySync AI is a website I created to help students stay organized and study for their classes. Students can make an account, add their courses, save notes, and use AI to create study guides and practice quizzes.

The goal of this project is to make studying easier by having everything in one place instead of using different websites or apps. Students can also keep track of their quiz scores and go back to study materials they have already created.

## Features

- Create an account and log in
- Student dashboard
- Add and delete courses
- Save and delete study materials
- Generate study guides using AI
- Create multiple-choice quizzes from notes
- Automatically grade quizzes
- Save AI-generated study guides and quizzes
- Keep track of quiz scores
- Log out of the account

## Technologies Used

### Frontend

- HTML
- CSS
- JavaScript

These are used to create the pages, style the website, and make buttons and other features work.

### Backend

- Node.js
- Express.js

These are used to run the server and handle requests from the website.

### Database

- PostgreSQL (Neon)

The database stores user accounts, courses, notes, generated content, and quiz scores.

### AI

- Google Gemini API

Gemini is used to generate study guides and quizzes based on the notes students upload.

### Login Security

- bcryptjs
- JSON Web Tokens (JWT)
- HTTP-only cookies

These help protect passwords and manage user logins.

## How to Run the Project (If running locally)

1. Install Node.js version 20 or newer.
2. Open the project folder in any code editor, ex: VS Code or IntelliJ.
3. Open the terminal in the project folder.
4. Run `npm install` to install the required packages.
5. Set up a PostgreSQL database:
   - Go to Neon and create a free account.
   - Create a new database project.
   - Copy the database connection string provided by Neon.
6. Create a `.env` file in the main project folder.
7. Add the following settings to the `.env` file:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL`
8. Set `GEMINI_MODEL` to an available Gemini model.
9. Run `npm start` to start the server.
10. Open `http://localhost:3000` in a browser.

## How Information Is Stored

StudySync AI uses five database tables to save information.

### Users

Stores information about registered users.

- `id`
- `username`
- `email`
- `password_hash`

### Courses

Stores the courses created by each user.

- `id`
- `user_id`
- `name`
- `created_at`

### Materials

Stores study notes and materials added by users.

- `id`
- `user_id`
- `course_id`
- `title`
- `notes`
- `created_at`

### AI Results

Stores study guides and quizzes created using Gemini.

- `id`
- `user_id`
- `material_id`
- `kind`
- `content`
- `created_at`

### Quiz Scores

Stores quiz results so students can track their progress.

- `id`
- `user_id`
- `material_id`
- `correct`
- `total`
- `created_at`

## How the Gemini API Works

StudySync AI uses Google's Gemini API to create study materials.

When a student saves notes, they can choose to generate a study guide or quiz. The server sends the notes to Gemini, which creates content based on the information provided.

Study guides are displayed with headings, paragraphs, and lists to make them easier to read.

For quizzes, Gemini returns questions, answer choices, correct answers, and explanations. The application checks the response before displaying the quiz.

After completing a quiz, students receive a score that can be saved to their account.

## Test Account

A test account is included for anyone who wants to try the website without created an account.

**Username:** `test`  
**Password:** `test`

The test account is already set up on the deployed website.

## How to Test StudySync AI

You can use your own notes or follow the example below to test out the website's features.

**You can use the practice notes labled as: 

Course: Name of your choice

Material Title: Name of your choice

Notes: [Practice Notes](TESTING.md)

**Live Website:** https://studysyncai-web.onrender.com

### Step 1: Log In

1. Open the live website using the link above.
2. Enter the test account information:
   - Username: `test`
   - Password: `test`
3. Log in to access the student dashboard.

### Step 2: Create a Course

1. Create a new course.
2. Name the course **Test Course**.
3. Save the course.

If Test Course already exists in the test account, it can be reused.

### Step 3: Add Study Material

1. Open Test Course.
2. Add a new study material.
3. Enter the following title:

**Introduction to StudySync AI**

4. Enter these sample notes:

Notes: [Practice Notes](TESTING.md)

5. Click **Save Material**.

You may also use notes from another subject instead of the example.

### Step 4: Generate a Study Guide

1. Find the **Choose Study Material** section.
2. Select the saved study material.
3. Click **Generate Study Guide**.
4. Review the study guide created using Gemini.

### Step 5: Generate and Complete a Quiz

1. Select the saved study material.
2. Click **Generate Quiz**.
3. Answer the multiple-choice questions.
4. Submit the quiz to check the answers.
5. Review the score, correct answers, and explanations.

### Step 6: View Saved Results

The dashboard includes saved AI history where users can review previously generated study guides and quizzes.

Users can also view their quiz scores to track their progress.

## Why I Created StudySync AI

I wanted to create something that would actually be useful for students.

Instead of just having a basic AI chatbot, StudySync AI lets students organize their courses and notes, turn their own materials into study guides, and practice with quizzes.

Students can also save their work and track their scores, which makes it easier to see how they're doing.

The main idea is to combine studying, organization, and AI into one website.

## Deployment

StudySync AI is hosted on Render and uses a PostgreSQL database hosted on Neon.

**GitHub Repository:**  
https://github.com/kokod-creator/studysyncai-web.git

**Live Website:**  
https://studysyncai-web.onrender.com

The website can be accessed through a browser without installing anything.

Because the application uses Render's free hosting plan, the server may take a little longer to load after a period of inactivity.

## Important Notes

- AI-generated answers are not always correct, so students should check their study materials.
- Passwords are stored using hashing rather than plain text.
- The `.env` file contains private information and should not be shared or uploaded to GitHub.
- The application requires an internet connection for AI features.