# 💰 Expense Tracker (JavaScript + LocalStorage)

## 📌 Project Overview

This is a simple **Expense Tracker Web Application** built using **HTML, CSS, and JavaScript**.
It allows users to:

* Register and Login
* Add daily expenses
* Store data in browser using **Local Storage**
* View all expenses in a clean UI

This project demonstrates core frontend concepts like:

* DOM Manipulation
* LocalStorage usage
* Basic Authentication
* CRUD operations

---

## 🚀 Features

### 🔐 Authentication

* User Registration
* User Login validation
* Current user tracking using LocalStorage

### 💵 Expense Management

* Add new expenses
* Store expenses locally
* Display all expenses
* Show amount, date, and description

### 📊 UI

* Clean and simple design
* Card-based expense display

---

## 🛠️ Tech Stack

* **HTML** – Structure
* **CSS** – Styling
* **JavaScript** – Logic & Functionality
* **LocalStorage** – Data persistence

---

## 📂 Project Structure

```
expense-tracker/
│
├── login.html
├── register.html
├── dashboard.html
├── addExpense.html
├── expenseList.html
│
├── login.css
├── register.css
├── addExpense.css
├── expenseList.css
│
├── auth.js
├── new.js
```

---

## ⚙️ How It Works

### 1️⃣ Registration

* User enters details
* Data is stored in LocalStorage using:

```js
localStorage.setItem(username, JSON.stringify(user));
```

---

### 2️⃣ Login

* Credentials are validated from LocalStorage
* On success:

```js
localStorage.setItem("currentUser", username);
```

* Redirect to dashboard

---

### 3️⃣ Add Expense

* User enters:

  * Name
  * Amount
  * Date
  * Description

* Stored as:

```js
localStorage.setItem(expenseName + "_" + date, JSON.stringify(expense));
```

---

### 4️⃣ Display Expenses

* Loop through localStorage
* Filter expense objects
* Display in UI cards

---

## 📸 Screens (Optional)

* Login Page
* Register Page
* Add Expense Page
* Expense List Page

*(You can add screenshots here later)*

---

## ⚠️ Limitations

* Data stored only in browser (no backend)
* Not secure (no encryption / hashing)
* No multi-device sync

---

## 🚀 Future Improvements

* Add **Update / Delete Expense**
* Add **Total Expense Calculation**
* Add **Logout Feature**
* Convert to **React**
* Connect with **Spring Boot Backend**
* Add **JWT Authentication**

---

## 🎯 Learning Outcomes

* Understanding of LocalStorage
* Handling form data
* JavaScript DOM manipulation
* Basic authentication flow
* Project structuring

---
