# 📘 COMP3133 – Assignment 1

## Employee Management System (GraphQL + MongoDB)

### 👤 My Introduction

- **Name:** Bramjot Singh
- **Student ID:** 101511990
- **Course:** COMP3133 – Full Stack Development II
- **Semester:** Winter 2026

---

## 📌 Project Description

This project is a backend Employee Management System built using:

- **Node.js**
- **Express**
- **GraphQL (Apollo Server)**
- **MongoDB (Mongoose)**
- **JWT Authentication**
- **Cloudinary (Image Upload)**

The system allows user authentication and full CRUD operations for employees.

---

## 🚀 Features

### 🔐 User Authentication

- Signup (Create new account)
- Login using **username or email**
- Password encryption using bcrypt
- JWT token generation

### 👨‍💼 Employee Management

- Add new employee
- Upload employee profile picture to Cloudinary
- Get all employees
- Search employee by ID
- Search by designation or department
- Update employee details
- Delete employee

---

## 🗄 Database

**Database Name:**

```
comp3133_101511990_Assignment1
```

### Collections:

- `users`
- `employees`

---

## 🖼 Cloudinary Integration

Employee profile images are uploaded to Cloudinary and the secure URL is stored in MongoDB.

---

## 🔑 Sample Login Credentials

```
Username: bramjot
Email: bramjot@test.com
Password: Test@123
```

---

## ⚙️ Installation Steps

1. Install dependencies:

```
npm install
```

2. Create `.env` file and add:

```
MONGO_URI=mongodb://127.0.0.1:27017/comp3133_101511990_Assignment1
JWT_SECRET=KFhBTTYgvA8GD_lK5m2Tqxegmvs
PORT=4000
CLOUDINARY_CLOUD_NAME=dyvlp6acb
CLOUDINARY_API_KEY=819397381722739
CLOUDINARY_API_SECRET=KFhBTTYgvA8GD_lK5m2Tqxegmvs
```

3. Run the server:

```
npm run dev
```

4. Open GraphQL Playground:

```
http://localhost:4000/graphql
```

---

## 📎 GitHub Repository

```
COMP3133_101511990_Assignment1
```

---

### ✅ Assignment Requirements Covered

- GraphQL Queries & Mutations
- MongoDB Schema Validation
- JWT Security
- Cloudinary Image Upload
- Error Handling
- Postman/Playground Testing

---
