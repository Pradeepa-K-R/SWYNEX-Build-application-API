# Recruitment Portal – Application API

## Live hosted demo

[Open API health](https://swynex-application-api.vercel.app/)

Verified HTTP 200 on December 31, 2026; 24 supplied synthetic practice records loaded. The demo runs in serverless memory, so changes may reset when the function restarts or run on a different instance. Role selection is a simulation, not real authentication. No production or personal recruitment data should be submitted.

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express.js](https://img.shields.io/badge/Express.js-REST_API-black)
![Validation](https://img.shields.io/badge/Validation-11%2F11_Passed-brightgreen)
![Task](https://img.shields.io/badge/Task-02-maroon)

## Project Overview

The Recruitment Portal Application API is a simulated backend system developed as part of the SWYNEX Technologies Full Stack Developer Internship.

This project extends the candidate workflow designed in Task 1 by implementing REST APIs for application retrieval, creation and workflow-based status updates.

## Internship Details

- Organization: SWYNEX Technologies
- Internship: Full Stack Developer
- Project: Recruitment Portal (Simulated)
- Task 2: Build Application API

## Key Features

- REST API development using Express.js
- CSV dataset integration
- Retrieval of application records
- Creation of new applications
- Workflow-based status updates
- Required field validation
- Duplicate application ID prevention
- Simulated role-based permissions
- Invalid status transition prevention
- Structured JSON responses
- HTTP status code handling

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| JavaScript | Application logic |
| CSV Parser | Dataset integration |
| JSON | Request and response format |
| PowerShell | API testing |
| Git and GitHub | Version control |

## System Architecture

```mermaid
graph TD
    A["Client or PowerShell"] --> B["Express REST API"]
    B --> C["Input Validation"]
    C --> D["Workflow and Permission Checks"]
    D --> E["In-Memory Application Collection"]
    F["Supplied CSV Dataset"] --> E
    E --> G["JSON Response"]
    G --> A
```

The diagram represents the main processing components. Validation and permission checks depend on the requested endpoint.

## Application Workflow

```mermaid
graph LR
    A["Open"] -->|Candidate| B["Pending"]
    B -->|Authorized Recruiter| C["Closed"]
```

| Acting Role | Allowed Operation |
|---|---|
| Candidate | Open to Pending |
| Recruiter | Pending to Closed when reviewer_role is recruiter |
| Viewer | No status update permitted |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Server health check |
| GET | /api/applications | Retrieve all applications |
| POST | /api/applications | Create an application |
| PATCH | /api/applications/:id/status | Update application status |

## HTTP Status Codes

| Code | Description |
|---|---|
| 200 | Successful retrieval or update |
| 201 | Application created |
| 400 | Invalid input or transition |
| 403 | Permission denied |
| 404 | Application not found |
| 409 | Duplicate application ID |

## Project Structure

```text
recruitment-portal-api/
├── data/
│   ├── data-dictionary.csv
│   ├── mock-input.json
│   └── practice-data.csv
├── docs/
│   ├── api-documentation.md
│   └── assumptions-and-decisions.md
├── screenshots/
├── src/
│   ├── dataLoader.js
│   └── server.js
├── validation/
│   ├── validation-template.csv
│   └── validation-results.csv
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

The structure highlights the main implementation and validation files.

## Installation and Execution

### Prerequisites

- Node.js
- npm
- PowerShell or a compatible terminal

### Install Dependencies

```bash
npm ci
```

### Start the Server

```bash
npm start
```

### Server URL

```text
http://127.0.0.1:3000
```

### Retrieve Applications

```text
http://127.0.0.1:3000/api/applications
```

The server loads 24 initial application records from the supplied practice dataset.

## Example POST Request

Endpoint: POST /api/applications

```json
{
    "application_id": "APPLICATION-0025",
    "role": "requester",
    "status": "open",
    "submitted_date": "2026-12-19",
    "reviewer_role": "recruiter"
}
```

Expected response: HTTP 201 Created.

## Example PATCH Request

Endpoint: PATCH /api/applications/APPLICATION-0016/status

```json
{
    "acting_role": "candidate",
    "status": "pending"
}
```

Expected response: HTTP 200 OK when the application is currently open.

## Validation Results

| Test ID | Test Case | Result |
|---|---|---|
| T01 | Retrieve all applications | PASS |
| T02 | Create application | PASS |
| T03 | Missing required field | PASS |
| T04 | Duplicate application ID | PASS |
| T05 | Candidate status update | PASS |
| T06 | Recruiter status update | PASS |
| T07 | Viewer permission | PASS |
| T08 | Invalid status transition | PASS |
| T09 | Application not found | PASS |
| T10 | Unauthorized reviewer | PASS |
| T11 | Final data verification | PASS |

### Testing Summary

- Total functional validation cases: 11
- Passed: 11
- Failed: 0
- Evidence screenshots: 13

[View Detailed Validation Results](validation/validation-results.csv)

## Screenshot Evidence

### Retrieve Applications

![GET API](screenshots/T01-list-applications.png)

### Create Application – HTTP 201

![POST API](screenshots/T02-post-http-status-201.png)

### Candidate Status Update

![Candidate Update](screenshots/T05-candidate-status-update.png)

### Recruiter Status Update

![Recruiter Update](screenshots/T06-recruiter-status-update.png)

### Viewer Permission Validation

![Viewer Permission](screenshots/T07-viewer-permission.png)

### Invalid Status Transition

![Invalid Transition](screenshots/T08-invalid-status-transition.png)

### Final Data Verification

![Final Verification](screenshots/T11-final-data-verification.png)

[View All Screenshots](screenshots/)

## Documentation

- [API Documentation](docs/api-documentation.md)
- [Assumptions, Decisions and Limitations](docs/assumptions-and-decisions.md)
- [Validation Results](validation/validation-results.csv)

## Data Source

The initial dataset was supplied by SWYNEX Technologies for the simulated recruitment portal project.

APPLICATION-0025 is a synthetic record created for testing.

The original CSV dataset remains unchanged during API operations.

## Current Limitations

- In-memory storage without permanent database persistence.
- Application changes reset when the server restarts.
- Simulated role permissions without real authentication.
- No individual candidate ownership verification.
- No strict calendar date validation.
- Local demonstration only.
- Selected functional tests rather than exhaustive security or performance testing.

## Future Enhancements

- Permanent database integration
- Secure authentication and authorization
- Recruiter dashboard integration
- Application search and filtering
- Automated API testing
- Deployment

## Conclusion

The Recruitment Portal Application API demonstrates REST API development, dataset integration, application creation, workflow-based status updates, input validation and simulated permission checks.

All eleven planned functional validation cases were completed successfully.

---

Developed as part of the SWYNEX Technologies Full Stack Developer Internship.