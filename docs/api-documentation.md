# Recruitment Portal – API Documentation

## 1. Project Overview

The Recruitment Portal Application API is a simulated backend system developed as part of Task 2 of the SWYNEX Technologies Full Stack Developer Internship.

The API supports application retrieval, creation, status updates, input validation and simulated role-based permissions.

## 2. Technology Stack

- Node.js
- Express.js
- JavaScript
- CSV Parser
- JSON
- PowerShell for API testing

## 3. Base URL

http://127.0.0.1:3000

## 4. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Server health check |
| GET | /api/applications | Retrieve all applications |
| POST | /api/applications | Create a new application |
| PATCH | /api/applications/:id/status | Update application status |

## 5. Server Health Check

Method: GET

Endpoint: /

Success Status: 200 OK

The endpoint displays the project name, task name, server status and total application count.

## 6. Retrieve All Applications

Method: GET

Endpoint: /api/applications

Success Status: 200 OK

The endpoint retrieves all application records currently available in memory.

Example Response:

```json
{
    "success": true,
    "message": "Applications retrieved successfully",
    "total": 24,
    "data": [
        {
            "application_id": "APPLICATION-0001",
            "role": "owner",
            "status": "pending",
            "submitted_date": "Submitted Date 1",
            "reviewer_role": "recruiter"
        }
    ]
}
```

The example shows one record for illustration.

## 7. Create Application

Method: POST

Endpoint: /api/applications

Content-Type: application/json

Example Request:

```json
{
    "application_id": "APPLICATION-0025",
    "role": "requester",
    "status": "open",
    "submitted_date": "2026-12-19",
    "reviewer_role": "recruiter"
}
```

Success Status: 201 Created

Example Response:

```json
{
    "success": true,
    "message": "Application created successfully",
    "data": {
        "application_id": "APPLICATION-0025",
        "role": "requester",
        "status": "open",
        "submitted_date": "2026-12-19",
        "reviewer_role": "recruiter"
    }
}
```

### Validation Rules

- All five fields are mandatory non-empty strings.
- Application ID must follow the APPLICATION-XXXX format, where XXXX represents four digits.
- Duplicate application IDs are rejected.
- Allowed roles: owner, agent and requester.
- New applications must have open status.
- Allowed reviewer roles: recruiter and viewer.

## 8. Update Application Status

Method: PATCH

Endpoint: /api/applications/:id/status

Content-Type: application/json

Example Endpoint:

/api/applications/APPLICATION-0016/status

Example Request:

```json
{
    "acting_role": "candidate",
    "status": "pending"
}
```

Success Status: 200 OK

Example Response:

```json
{
    "success": true,
    "message": "Application status updated successfully",
    "previous_status": "open",
    "data": {
        "application_id": "APPLICATION-0016",
        "role": "owner",
        "status": "pending",
        "submitted_date": "Submitted Date 1",
        "reviewer_role": "recruiter"
    }
}
```

## 9. Workflow Rules

```mermaid
flowchart LR
    A[Open] -->|Candidate| B[Pending]
    B -->|Authorized Recruiter| C[Closed]
```

| Acting Role | Allowed Operation |
|---|---|
| Candidate | Open to Pending |
| Recruiter | Pending to Closed when reviewer_role is recruiter |
| Viewer | No status update permitted |

Invalid status transitions are rejected.

## 10. HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful retrieval or update |
| 201 | Application created successfully |
| 400 | Invalid input or status transition |
| 403 | Permission denied |
| 404 | Application not found |
| 409 | Duplicate application ID |

## 11. Data Management

- The supplied practice-data.csv contains 24 initial application records.
- Records are loaded into memory when the server starts.
- New applications and status updates modify the in-memory collection.
- The original CSV dataset remains unchanged.
- Restarting the server resets the application collection.

## 12. API Testing

The API was tested using PowerShell Invoke-RestMethod and Invoke-WebRequest commands.

Eleven functional validation cases were completed successfully.

Detailed validation results:

[Validation Results](../validation/validation-results.csv)

Screenshot evidence:

[Screenshots](../screenshots/)

## 13. Limitations

- No permanent database storage.
- No real user authentication.
- Acting roles are supplied through simulated API requests.
- No individual user ownership verification.
- Submitted dates are checked as non-empty strings rather than strict calendar dates.
- The API is intended for local demonstration and educational purposes.

## 14. Conclusion

The Application API successfully demonstrates application retrieval, creation, workflow-based status updates, input validation and simulated permission checks for the Recruitment Portal project.