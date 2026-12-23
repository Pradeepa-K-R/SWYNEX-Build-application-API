# Recruitment Portal – Assumptions, Decisions and Limitations

## 1. Project Information

- Organization: SWYNEX Technologies
- Internship: Full Stack Developer Internship
- Project: Recruitment Portal (Simulated)
- Task 2: Build Application API

## 2. Assumptions

- The project is intended for educational and simulation purposes.
- The supplied practice dataset contains 24 initial application records.
- Each application has a unique application ID.
- Each newly created application starts with open status.
- Application statuses are open, pending and closed.
- Application roles are owner, agent and requester.
- Reviewer roles are recruiter and viewer.
- Candidate, recruiter and viewer are simulated acting roles.
- Supplied date placeholders are preserved without modification.

## 3. Technical Decisions

| Decision | Reason |
|---|---|
| Node.js | Provides a JavaScript backend runtime |
| Express.js | Simplifies REST API development |
| CSV Parser | Loads the supplied practice dataset |
| JSON | Provides structured API requests and responses |
| In-memory storage | Simplifies local simulation |
| GET method | Retrieves application records |
| POST method | Creates new applications |
| PATCH method | Updates application status |
| HTTP status codes | Communicates success and failure clearly |
| PowerShell | Tests API endpoints without additional software |

## 4. Workflow Decisions

The application follows this workflow:

```mermaid
flowchart LR
    A[Open] -->|Candidate| B[Pending]
    B -->|Authorized Recruiter| C[Closed]
```

- Candidates can change open applications to pending.
- Recruiters can change pending applications to closed when the assigned reviewer role is recruiter.
- Viewers cannot update application status.
- Invalid transitions are rejected.
- Rejected requests must not modify application records.

These workflow rules are design decisions carried forward from Task 1.

## 5. Input Validation Decisions

The API checks:

- Missing or empty required fields.
- Invalid application ID format.
- Duplicate application IDs.
- Invalid application roles.
- Invalid initial application status.
- Invalid reviewer roles.
- Nonexistent applications during status updates.
- Unauthorized status updates.
- Invalid workflow transitions.

## 6. Data Source and Usage

- The original practice dataset was supplied by SWYNEX Technologies.
- The supplied dataset is used as the initial application collection.
- No external personal or confidential candidate data is used.
- APPLICATION-0025 is a synthetic test record created for validation.
- Express.js and CSV Parser are open-source dependencies.
- The original practice dataset is not modified by API operations.

## 7. Validation Results

Eleven planned functional validation cases were completed successfully.

- Total test cases: 11
- Passed: 11
- Failed: 0
- Evidence screenshots: 13

Detailed results are available in:

[Validation Results](../validation/validation-results.csv)

## 8. Current Limitations

- No permanent database storage.
- Application changes are lost when the server restarts.
- No real authentication or login system.
- Role permissions are simulated using request parameters.
- No individual candidate ownership verification.
- Submitted dates are not strictly validated as calendar dates.
- No pagination or advanced search functionality.
- The API is intended for local demonstration.
- The completed tests cover selected functional scenarios, not exhaustive security or performance testing.

## 9. Future Enhancements

- Integrate a permanent database.
- Implement secure authentication.
- Implement identity-based authorization.
- Integrate the recruiter dashboard.
- Add application filtering and pagination.
- Add automated API testing.
- Deploy the application to a suitable hosting platform.

## 10. Conclusion

The implemented API demonstrates application retrieval, creation, workflow-based status updates, input validation and simulated role permissions.

The technical decisions prioritize simplicity, reproducibility and compatibility with the supplied recruitment portal dataset.