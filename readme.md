# 🚀 Dynamic Portfolio (MERN Stack)

A **full-stack developer portfolio** built with **React**, **Node.js**, **Express**, **MongoDB**, and **Tailwind CSS**.  
This portfolio allows you to **add, edit, delete, and view projects dynamically** via a backend API, making it fully editable and scalable.

---

## 🧩 Features

- **Dynamic Projects**: Add, edit, delete projects via React frontend with MongoDB storage.
- **CRUD API**: Node.js + Express backend with MongoDB for full CRUD operations.
- **Responsive Design**: Styled using Tailwind CSS for mobile and desktop.
- **Real-time Updates**: Project list updates immediately on add/edit/delete.
- **Professional Layout**: Clean and modern design ready for deployment.

---

## 🛠 Tech Stack

| Frontend                        | Backend           | Database        | Styling         |
|---------------------------------|-------------------|-----------------|---------------- |
| React                           | Node.js           | MongoDB         | Tailwind CSS    |
| Hooks (`useState`, `useEffect`) | Express.js        | Mongoose ODM    | Responsive UI   |
| Fetch API                       | REST API routes   | CRUD Operations | Utility Classes |

---

## 📁 Project Structure

```
portfolio/
├── backend/
│   ├── config/
│   │   └── db.js           # MongoDB connection setup
│   ├── models/
│   │   └── Project.js      # Mongoose project schema
│   ├── routes/
│   │   └── projects.js     # Express API routes for projects
│   ├── server.js           # Backend entry point
│   ├── package.json
│   └── .env                # Environment variables
│
└── frontend/
    ├── src/
    │   ├── App.js          # Main React component
    │   ├── index.js        # React entry point
    │   └── index.css       # Tailwind CSS imports
    ├── package.json
    └── tailwind.config.js
```


## ⚙️ Setup & Installation

1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/portfolio.git
cd 


2️⃣ Setup Backend
cd backend
npm install

Create a .env file in backend/:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Start the backend server:

npm run dev


3️⃣ Setup Frontend

cd ../frontend
npm install
npm start

Frontend will run at http://localhost:3000 and connect to the backend at http://localhost:5000.


🔗 API Endpoints

| Method | Endpoint            | Description            |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/projects`     | Get all projects       |
| POST   | `/api/projects`     | Add a new project      |
| PUT    | `/api/projects/:id` | Update a project by ID |
| DELETE | `/api/projects/:id` | Delete a project by ID |


🎨 Usage
1. Open the React app in your browser.
2. Add New Project: Fill the form and click "Add Project".
3. Edit Project: Click the Edit button on a project, update fields, and submit.
4. Delete Project: Click the Delete button to remove a project.
5. Projects update dynamically and are stored in MongoDB.


## 👨‍💻 Author
Gaurav Sharma  
[LinkedIn](https://www.linkedin.com/in/gauravs-sharma) | [GitHub](https://github.com/gauravs-sh)


