# Hostel Management System (MySQL Edition)

A ready-to-import Spring Boot + Maven project for hostel resident management, using MySQL.

## 1. Requirements
- Java JDK 17 or later
- Spring Tools Suite (STS) / Eclipse with Spring Tools
- MySQL Server 8.0 or later
- Internet connection on first Maven build (to download dependencies)

## 2. Create the database
Start MySQL Server, then run this SQL in MySQL Workbench or the MySQL command line:

```sql
CREATE DATABASE hostel_management;
```

The application can also create the database automatically when the MySQL user has permission to do so, because the JDBC URL includes `createDatabaseIfNotExist=true`.

## 3. Configure your MySQL username and password
Open:

`src/main/resources/application.properties`

Default settings are:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hostel_management?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
spring.datasource.username=root
spring.datasource.password=root
```

Change `spring.datasource.password` to your actual MySQL root password. The default `root` password in this project is only a placeholder; it is not guaranteed to match your MySQL installation.

Alternatively, set environment variables `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`. The application uses Hibernate `ddl-auto=update` to create/update the required table automatically.

## 4. Import into Spring Tools Suite
1. Extract `Hostel-Management-System-MySQL.zip`.
2. Open Spring Tools Suite.
3. Select **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `hostel-management-system-mysql` folder.
5. Select the project and click **Finish**.
6. Wait for Maven dependencies to download.
7. Open `HostelManagementApplication.java`.
8. Right-click → **Run As → Spring Boot App**.

Use JDK 17 for the project and configure STS to launch with a supported JDK 17 installation if you encounter Java runtime/module errors.

## 5. Open the application
Visit: [http://localhost:8080](https://hostel-management-system-production-262526d4.up.railway.app/)

The frontend is served directly by Spring Boot; no separate frontend server is required.

## 6. REST API
Base URL: `/api/v1/hostel-students`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/hostel-students` | List all students |
| GET | `/api/v1/hostel-students/{id}` | Get one student |
| POST | `/api/v1/hostel-students` | Add student |
| PUT | `/api/v1/hostel-students/{id}` | Update student |
| DELETE | `/api/v1/hostel-students/{id}` | Delete student |
| GET | `/api/v1/hostel-students/reports/pending-fees` | Students with pending fees |
| GET | `/api/v1/hostel-students/reports/room?roomNo=A101` | Room occupants |
| GET | `/api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31` | Admissions in date range |

### Example POST body
```json
{
  "studentName": "Aarav Kumar",
  "roomNumber": "A101",
  "admissionDate": "2026-11-30",
  "totalFees": 50000,
  "feesPaid": 30000
}
```

`pendingFees` is calculated by the service as `totalFees - feesPaid`; it is not accepted from the client. Fees must be non-negative, fees paid cannot exceed total fees, and room number must contain 1–10 letters, digits or hyphens.

## 7. Project structure
- `controller` — REST endpoints
- `service` — validation and pending-fee calculation
- `repository` — Spring Data JPA queries
- `entity` — JPA student entity
- `dto` — validated request DTO
- `exception` — JSON error responses
- `src/main/resources/static` — Bootstrap frontend (HTML, CSS, JavaScript)

## Notes
- Bootstrap is loaded from jsDelivr CDN, so browser internet access is needed for Bootstrap styling and icons.
- The first Maven build needs internet access to download Spring Boot and MySQL dependencies.
- Database credentials must match your local MySQL installation.
DASHBOARD:
<img width="1917" height="955" alt="sb1" src="https://github.com/user-attachments/assets/29669519-09aa-4938-8a53-313098cab9be" />



PENDING_LIST:
<img width="1837" height="890" alt="sb2" src="https://github.com/user-attachments/assets/e70ef111-c06b-4458-ba66-df1cbd81d45e" />

ROOM REPORT:
<img width="1917" height="962" alt="sb3" src="https://github.com/user-attachments/assets/e83357dc-bb51-420e-973a-306eecb643f4" />

PENDING LIST REPORT:
<img width="1595" height="558" alt="sb4" src="https://github.com/user-attachments/assets/0927e19a-b05c-434f-9326-e942529369d1" />

ADMISSION REPORT:
<img width="1645" height="616" alt="sb5" src="https://github.com/user-attachments/assets/ed7a8994-6e1d-48cf-a6fc-5f08764f6377" />









# Hostel Management System

A web-based Hostel Management System developed using **Java, Spring Boot, Spring Data JPA, and MySQL**. The application helps manage hostel-related information through a web interface and backend REST APIs.

## Live Application

[Open Hostel Management System](https://hostel-management-system-production-262526d4.up.railway.app/)


5.

## Features

- Manage hostel-related information through a web application.
- REST API backend built with Spring Boot.
- MySQL database integration using Spring Data JPA and Hibernate.
- Cloud deployment using Railway.

## Technology Stack

- **Backend:** Java, Spring Boot
- **Database:** MySQL
- **ORM:** Spring Data JPA, Hibernate
- **Frontend:** HTML, CSS, JavaScript
- **Deployment:** Railway

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/hostels` | Retrieve hostel records |
| `POST` | `/api/hostels` | Add a hostel record |
| `GET` | `/api/rooms` | Retrieve room records |
| `POST` | `/api/rooms` | Add a room record |
| `GET` | `/api/students` | Retrieve student records |
| `POST` | `/api/students` | Add a student record |

*Update the endpoint paths and methods above to match the routes implemented in the project.*

## Project Purpose

This project was developed as an academic project to gain practical experience in Spring Boot development, REST API implementation, database integration, and cloud deployment.

