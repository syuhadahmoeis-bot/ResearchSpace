# ResearchSpace
### Your Research, Organised.

ResearchSpace is a web-based Research Paper Organizer designed to help students manage, organise and keep track of their academic research papers in one convenient platform.

The system provides a simple and organised space where users can store research paper information, categorise papers by topic, monitor reading progress and manage their personal research collection.

---

## Project Overview

**Project Name:** ResearchSpace  
**Project Type:** Web-Based Application  
**Course:** IMS566  
**Purpose:** Academic Research Paper Management

ResearchSpace aims to make academic research management easier by providing users with tools to organise their research materials and monitor their reading activities.

## Features

### 1. User Authentication
- User registration and login.
- Form validation and error notifications.
- Forgot password and password reset functionality.
- User profile management.

### 2. Dashboard
- Overview of the user's research collection.
- Summary of total research papers.
- Reading status statistics.
- Visual representation of reading progress.
- Recently added research papers.

### 3. My Papers
- Add new research papers.
- Edit existing paper information.
- Delete unwanted records.
- Search papers by title, author or other details.
- Filter papers according to reading status.
- Store DOI or URL links for research references.

### 4. Research Topics
- Organise research papers according to research topics.
- View papers associated with each topic.
- Search and explore research categories.

### 5. My Collection
- View the user's organised research library.
- Search and filter collected papers.
- Monitor reading progress.
- Access stored research information.

### 6. Profile
- View personal account information.
- Update profile name.
- Manage user account details.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Website styling and layout |
| Bootstrap 5 | Responsive design |
| JavaScript | Interactive functionality |
| Bootstrap Icons | Interface icons |
| Chart.js | Dashboard data visualisation |
| LocalStorage | Store user and research paper data |

## Website Design

ResearchSpace uses an editorial academic design approach with an Olive Green, Ivory and Muted Gold colour palette.

The interface focuses on:
- Simple and organised navigation.
- Readable typography.
- Consistent page layouts.
- Responsive design for different screen sizes.
- A clean academic environment.

## How to Run the Project

1. Download or clone this repository.
2. Extract the project folder if downloaded as a ZIP file.
3. Open the `ResearchSpace` folder.
4. Open `index.html` using a web browser.
5. Register a new account or log in to access the dashboard.

No database server is required to run the prototype.

## Project Structure

```text
ResearchSpace/
│
├── index.html
├── register.html
├── dashboard.html
├── papers.html
├── topics.html
├── collection.html
├── profile.html
├── README.md
│
├── css/
│   ├── style.css
│   ├── dashboard.css
│   ├── papers.css
│   ├── topics.css
│   ├── collection.css
│   ├── profile.css
│   └── navbar.css
│
└── js/
    ├── auth.js
    ├── dashboard.js
    ├── papers.js
    ├── topics.js
    ├── collection.js
    └── profile.js
```

## Data Storage

ResearchSpace uses browser LocalStorage to store user account information and research paper records.

This allows the prototype to retain data within the same browser without requiring a separate database.

**Note:** Since the application uses LocalStorage, stored data is browser-specific and does not automatically synchronise between different devices or browsers. The authentication system is intended for demonstration purposes and is not designed for production use.

## Project Objectives

- To provide a convenient platform for managing academic research papers.
- To improve the organisation of research materials.
- To help users monitor their reading progress.
- To simplify the process of searching and accessing stored research information.
- To develop a responsive and user-friendly web application.

---

**ResearchSpace — Your Research, Organised.**