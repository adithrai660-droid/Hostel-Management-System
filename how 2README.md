[1mdiff --cc README.md[m
[1mindex d1fa098,49cc4e3..0000000[m
[1m--- a/README.md[m
[1m+++ b/README.md[m
[36m@@@ -1,93 -1,65 +1,161 @@@[m
[32m++<<<<<<< HEAD[m
[32m +# Hostel Management System (MySQL Edition)[m
[32m +[m
[32m +A ready-to-import Spring Boot + Maven project for hostel resident management, using MySQL.[m
[32m +[m
[32m +## 1. Requirements[m
[32m +- Java JDK 17 or later[m
[32m +- Spring Tools Suite (STS) / Eclipse with Spring Tools[m
[32m +- MySQL Server 8.0 or later[m
[32m +- Internet connection on first Maven build (to download dependencies)[m
[32m +[m
[32m +## 2. Create the database[m
[32m +Start MySQL Server, then run this SQL in MySQL Workbench or the MySQL command line:[m
[32m +[m
[32m +```sql[m
[32m +CREATE DATABASE hostel_management;[m
[32m +```[m
[32m +[m
[32m +The application can also create the database automatically when the MySQL user has permission to do so, because the JDBC URL includes `createDatabaseIfNotExist=true`.[m
[32m +[m
[32m +## 3. Configure your MySQL username and password[m
[32m +Open:[m
[32m +[m
[32m +`src/main/resources/application.properties`[m
[32m +[m
[32m +Default settings are:[m
[32m +[m
[32m +```properties[m
[32m +spring.datasource.url=jdbc:mysql://localhost:3306/hostel_management?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata[m
[32m +spring.datasource.username=root[m
[32m +spring.datasource.password=root[m
[32m +```[m
[32m +[m
[32m +Change `spring.datasource.password` to your actual MySQL root password. The default `root` password in this project is only a placeholder; it is not guaranteed to match your MySQL installation.[m
[32m +[m
[32m +Alternatively, set environment variables `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`. The application uses Hibernate `ddl-auto=update` to create/update the required table automatically.[m
[32m +[m
[32m +## 4. Import into Spring Tools Suite[m
[32m +1. Extract `Hostel-Management-System-MySQL.zip`.[m
[32m +2. Open Spring Tools Suite.[m
[32m +3. Select **File → Import → Maven → Existing Maven Projects**.[m
[32m +4. Browse to the extracted `hostel-management-system-mysql` folder.[m
[32m +5. Select the project and click **Finish**.[m
[32m +6. Wait for Maven dependencies to download.[m
[32m +7. Open `HostelManagementApplication.java`.[m
[32m +8. Right-click → **Run As → Spring Boot App**.[m
[32m +[m
[32m +Use JDK 17 for the project and configure STS to launch with a supported JDK 17 installation if you encounter Java runtime/module errors.[m
[32m +[m
[32m +## 5. Open the application[m
[32m +Visit: http://localhost:8080[m
[32m +[m
[32m +The frontend is served directly by Spring Boot; no separate frontend server is required.[m
[32m +[m
[32m +## 6. REST API[m
[32m +Base URL: `/api/v1/hostel-students`[m
[32m +[m
[32m +| Method | Endpoint | Purpose |[m
[32m +|---|---|---|[m
[32m +| GET | `/api/v1/hostel-students` | List all students |[m
[32m +| GET | `/api/v1/hostel-students/{id}` | Get one student |[m
[32m +| POST | `/api/v1/hostel-students` | Add student |[m
[32m +| PUT | `/api/v1/hostel-students/{id}` | Update student |[m
[32m +| DELETE | `/api/v1/hostel-students/{id}` | Delete student |[m
[32m +| GET | `/api/v1/hostel-students/reports/pending-fees` | Students with pending fees |[m
[32m +| GET | `/api/v1/hostel-students/reports/room?roomNo=A101` | Room occupants |[m
[32m +| GET | `/api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31` | Admissions in date range |[m
[32m +[m
[32m +### Example POST body[m
[32m +```json[m
[32m +{[m
[32m +  "studentName": "Aarav Kumar",[m
[32m +  "roomNumber": "A101",[m
[32m +  "admissionDate": "2026-11-30",[m
[32m +  "totalFees": 50000,[m
[32m +  "feesPaid": 30000[m
[32m +}[m
[32m +```[m
[32m +[m
[32m +`pendingFees` is calculated by the service as `totalFees - feesPaid`; it is not accepted from the client. Fees must be non-negative, fees paid cannot exceed total fees, and room number must contain 1–10 letters, digits or hyphens.[m
[32m +[m
[32m +## 7. Project structure[m
[32m +- `controller` — REST endpoints[m
[32m +- `service` — validation and pending-fee calculation[m
[32m +- `repository` — Spring Data JPA queries[m
[32m +- `entity` — JPA student entity[m
[32m +- `dto` — validated request DTO[m
[32m +- `exception` — JSON error responses[m
[32m +- `src/main/resources/static` — Bootstrap frontend (HTML, CSS, JavaScript)[m
[32m +[m
[32m +## Notes[m
[32m +- Bootstrap is loaded from jsDelivr CDN, so browser internet access is needed for Bootstrap styling and icons.[m
[32m +- The first Maven build needs internet access to download Spring Boot and MySQL dependencies.[m
[32m +- Database credentials must match your local MySQL installation.[m
[32m++=======[m
[32m+ DASHBOARD:[m
[32m+ <img width="1917" height="955" alt="sb1" src="https://github.com/user-attachments/assets/29669519-09aa-4938-8a53-313098cab9be" />[m
[32m+ [m
[32m+ [m
[32m+ [m
[32m+ PENDING_LIST:[m
[32m+ <img width="1837" height="890" alt="sb2" src="https://github.com/user-attachments/assets/e70ef111-c06b-4458-ba66-df1cbd81d45e" />[m
[32m+ [m
[32m+ ROOM REPORT:[m
[32m+ <img width="1917" height="962" alt="sb3" src="https://github.com/user-attachments/assets/e83357dc-bb51-420e-973a-306eecb643f4" />[m
[32m+ [m
[32m+ PENDING LIST REPORT:[m
[32m+ <img width="1595" height="558" alt="sb4" src="https://github.com/user-attachments/assets/0927e19a-b05c-434f-9326-e942529369d1" />[m
[32m+ [m
[32m+ ADMISSION REPORT:[m
[32m+ <img width="1645" height="616" alt="sb5" src="https://github.com/user-attachments/assets/ed7a8994-6e1d-48cf-a6fc-5f08764f6377" />[m
[32m+ [m
[32m+ [m
[32m+ [m
[32m+ [m
[32m+ [m
[32m+ [m
[32m+ [m
[32m+ [m
[32m+ [m
[32m+ # Hostel Management System[m
[32m+ [m
[32m+ A web-based Hostel Management System developed using **Java, Spring Boot, Spring Data JPA, and MySQL**. The application helps manage hostel-related information through a web interface and backend REST APIs.[m
[32m+ [m
[32m+ ## Live Application[m
[32m+ [m
[32m+ [Open Hostel Management System](https://hostel-management-system-production-482bd99c.up.railway.app/)[m
[32m+ [m
[32m+ ## Features[m
[32m+ [m
[32m+ - Manage hostel-related information through a web application.[m
[32m+ - REST API backend built with Spring Boot.[m
[32m+ - MySQL database integration using Spring Data JPA and Hibernate.[m
[32m+ - Cloud deployment using Railway.[m
[32m+ [m
[32m+ ## Technology Stack[m
[32m+ [m
[32m+ - **Backend:** Java, Spring Boot[m
[32m+ - **Database:** MySQL[m
[32m+ - **ORM:** Spring Data JPA, Hibernate[m
[32m+ - **Frontend:** HTML, CSS, JavaScript[m
[32m+ - **Deployment:** Railway[m
[32m+ [m
[32m+ ## API Endpoints[m
[32m+ [m
[32m+ | Method | Endpoint | Description |[m
[32m+ |---|---|---|[m
[32m+ | `GET` | `/api/hostels` | Retrieve hostel records |[m
[32m+ | `POST` | `/api/hostels` | Add a hostel record |[m
[32m+ | `GET` | `/api/rooms` | Retrieve room records |[m
[32m+ | `POST` | `/api/rooms` | Add a room record |[m
[32m+ | `GET` | `/api/students` | Retrieve student records |[m
[32m+ | `POST` | `/api/students` | Add a student record |[m
[32m+ [m
[32m+ *Update the endpoint paths and methods above to match the routes implemented in the project.*[m
[32m+ [m
[32m+ ## Project Purpose[m
[32m+ [m
[32m+ This project was developed as an academic project to gain practical experience in Spring Boot development, REST API implementation, database integration, and cloud deployment.[m
[32m+ [m
[32m++>>>>>>> origin/main[m
