# Clinic Management System

## Project Description

Clinic Management System is a web based application developed to manage the day to day activities of a clinic.  
The system reduces manual work and helps in maintaining patient records digitally.

The project provides role based access for doctors and receptionists.  
Receptionists can add patients and generate tokens, while doctors can view patient queues, add prescriptions and check patient history.

Firebase Authentication is used for secure login and Firestore Database is used for real time data storage.

---
### Live Demo & Repository

- Live Project (Firebase Hosting):
https://clinic-management-system-ba7b8.web.app

- GitHub Repository:
https://github.com/KarishmaYadav23/Clinic-Management-System
---
## Problem Statement

In traditional clinics, patient records, tokens, and billing details are often managed manually, which leads to:
- Difficulty in maintaining patient history
- Time-consuming record handling
- Communication gaps between doctor and receptionist
This system provides a digital solution where all patient details, prescriptions, and billing information are stored securely and can be accessed anytime.
---
## Technologies Used

| Technology              | Purpose            |
| ----------------------- | ------------------ |
| HTML                    | Structure          |
| CSS                     | Styling            |
| JavaScript              | Logic & Validation |
| Firebase Authentication | Secure Login       |
| Firebase Firestore      | Database           |
| Firebase Hosting        | Deployment         |


---

## User Roles

### Doctor
Doctors can log in securely, view patient queue, add prescriptions and check patient history.

### Receptionist
Receptionists can log in securely, add patients, generate tokens and manage billing.

---

## Features

Role based login system  
Patient registration  
Automatic token generation  
View patient queue  
Prescription management  
Patient history  
Billing module  
Activity logging  
Responsive user interface  

---

## Project Folder Structure

index.html  
doctor-login.html  
receptionist-login.html  
doctor-dashboard.html  
receptionist-dashboard.html  
add-patient.html  
view-patient.html  
view-tokens.html  
add-prescription.html  
generate-bill.html  
patient-history.html  
style.css  
background.jpg  
firebase-config.js  
auth.js  
logger.js  
patient.js  
view-patient.js  
view-tokens.js  
doctor.js  
prescription.js  
billing.js  
patient-history.js  
README.md  

---
## Database Design (Firebase)

- Doctors Collection
- Receptionists Collection
- Patients Collection
- Tokens Collection
- Prescriptions Collection
- Bills Collection

All records are stored securely in Firebase Firestore.

## Firebase Configuration

Firebase Authentication is used for secure login.  
Firestore Database is used for storing users, patients, tokens, prescriptions, bills and logs.

---

## How to Run the Project

### Option 1: Run the Project Locally

- Clone the repository:
  **https://github.com/KarishmaYadav23/Clinic-Management-System**
- Open the project folder using Visual Studio Code.
- Make sure all project files (HTML, CSS, JavaScript) are present in the root directory.
- Open the index.html file using Live Server
   (Right-click on index.html → Open with Live Server)
The application will open in your default web browser and run locally.

### Option 2: Run the Project Using Live Link

- The project is also deployed on Firebase Hosting.
- Open the live website directly using the link below:
    **https://clinic-management-system-ba7b8.web.app**
 No local setup is required to access the application using the live link.

## Note
Login credentials are provided separately for evaluation purposes and are not included in this public repository for security reasons.

---
## Authentication Note

Login credentials for Doctor and Receptionist are created and managed manually by the clinic administrator.
For security reasons, actual credentials are not shared in this public repository.
Demo credentials can be provided during evaluation if required.

---
## Testing & Code Quality

- Modular JavaScript code
- CRUD operations tested
- Secure authentication flow
- Maintainable and portable design
- Logging implemented for key actions

## Future Enhancements

Admin panel  
Appointment scheduling  
Email or SMS notifications  
Advanced billing reports  
Improved security rules  

---

## Conclusion

Clinic Management System provides an efficient and secure solution for managing clinic operations.  
The project follows role based access control and real time database integration.

---

## Student Details

Name: Karishma Yadav  
Course: Bachelor of Computer Applications  
Project Type: Internship Project
