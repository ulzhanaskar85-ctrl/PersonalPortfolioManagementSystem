# Personal Portfolio Management System
## Student Information
- **Name:** Ulzhan Askar
- **Group:** SE-2514
- **Course:** Web Application Architecture
- **Technology:** Node.js and Express.js
## 1. Project Overview
The Personal Portfolio Management System is a REST API developed using Node.js and Express.js.

The application allows users to manage personal portfolio profiles and professional skills. It supports CRUD operations (Create, Read, Update, Delete).
## 2. Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman
- Git and GitHub
## 3. Project Structure

```text
PersonalPortfolio/
│
├── controllers/
│   ├── profileController.js
│   └── skillController.js
│
├── middleware/
│   ├── validateProfile.js
│   ├── validateSkill.js
│   ├── logger.js
│   └── errorHandler.js
│
├── models/
│   ├── profileModel.js
│   └── skillModel.js
│
├── routes/
│   ├── profileRoutes.js
│   └── skillRoutes.js
│
├── screenshots/
├── app.js
├── package.json
├── package-lock.json
└── README.md
```
## 4. Application Architecture
The project follows the MVC (Model-View-Controller) architecture.

- **Models:** Store and manage profile and skill data.
- **Controllers:** Handle application logic and HTTP requests.
- **Routes:** Define API endpoints using Express Router.
- **Middleware:** Handle logging, validation, and errors.

The application uses modular routing to separate profile and skill operations.

## 5. API Endpoints
### Profile API
Base URL: `/api/profiles`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles/:id` | Get profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |
### Skill API
Base URL: `/api/skills`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/skills` | Get all skills |
| GET | `/api/skills/:id` | Get skill by ID |
| POST | `/api/skills` | Create a new skill |
| PUT | `/api/skills/:id` | Update a skill |
| DELETE | `/api/skills/:id` | Delete a skill |
## 6. Middleware and Error Handling
The application includes:

- `express.json()` for parsing JSON request bodies.
- Custom logging middleware for recording HTTP requests.
- Profile validation middleware.
- Skill validation middleware.
- Centralized error-handling middleware.

The API uses the following HTTP status codes:

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request data |
| 404 | Resource or route not found |
| 500 | Internal server error |
## 7. Installation and Running
### Requirements
- Node.js
- npm
### Installation
Clone the repository and open the project folder.

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The server runs at:

```text
http://localhost:3000
```
## 8. API Testing with Postman
All API endpoints were tested using Postman.

The tests include successful requests, invalid data, missing resources, deletion, and error handling.
### Profile API Tests

**1. Get All Profiles**

![Get All Profiles](screenshots/01-get-all-profiles.png)

**2. Get Profile by ID**

![Get Profile by ID](screenshots/02-get-profile-by-id.png)

**3. Get Nonexistent Profile**

![Get Nonexistent Profile](screenshots/03-get-nonexistent-profile.png)

**4. Create Profile**

![Create Profile](screenshots/04-create-profile.png)

**5. Invalid Profile Data**

![Invalid Profile](screenshots/05-invalid-profile.png)

**6. Update Profile**

![Update Profile](screenshots/06-update-profile.png)

**7. Update Nonexistent Profile**

![Update Nonexistent Profile](screenshots/07-update-nonexistent-profile.png)

**8. Delete Profile**

![Delete Profile](screenshots/08-delete-profile.png)

**9. Verify Deleted Profile**

![Verify Deleted Profile](screenshots/09-verify-deleted-profile.png)

**10. Unknown Profile Route**

![Unknown Route](screenshots/10-unknown-route.png)
### Skill API Tests

**11. Get All Skills**

![Get All Skills](screenshots/11-get-all-skills.png)

**12. Get Skill by ID**

![Get Skill by ID](screenshots/12-get-skill-by-id.png)

**13. Get Nonexistent Skill**

![Get Nonexistent Skill](screenshots/13-get-nonexistent-skill.png)

**14. Create Skill**

![Create Skill](screenshots/14-create-skill.png)

**15. Update Skill**

![Update Skill](screenshots/15-update-skill.png)

**16. Delete Skill**

![Delete Skill](screenshots/16-delete-skill.png)

**17. Invalid Skill Data**

![Invalid Skill](screenshots/17-invalid-skill.png)
### Additional Error Handling Tests
**18. Malformed JSON Request**

![Malformed JSON](screenshots/18-malformed-json.png)

**19. Unknown Route**

![Unknown Route](screenshots/19-unknown-route.png)
## 9. Data Storage
The application currently uses in-memory arrays to store profiles and skills.

This approach allows testing CRUD operations without connecting to an external database. Data resets when the server restarts.
## 10. Conclusion
This project demonstrates how to build a REST API using Express.js and the MVC architecture.

It includes modular routing, CRUD operations, custom middleware, request validation, and centralized error handling.

All implemented endpoints were tested using Postman.