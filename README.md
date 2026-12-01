# TradeTracker Pro - Daily Trading Journal

**Course:** INFR3120 - Web and Script Programming  
**Assignment:** Assignment 3
**Live Deployment:** https://trading-tracker-app.onrender.com
**GitHub Repository:** https://github.com/ShahryarSh/Trading-Tracker-App

---

## Project Overview
**TradeTracker Pro** is a database-driven web application designed to help traders log, monitor, and analyze their daily trading activity, while keeping track of profitability

The application follows the Model-View-Controller (MVC) architectural pattern built on the Node.js / Express framework and connects to a cloud database hosted on MongoDB Atlas.

---

## Features & CRUD Capabilities
* **Create (Log New Trade)**: Form to record daily trade entries, execution, asset/ticker symbol, trade type, P/L ($), and strategy notes.
* **Read (Trading Journal)**: Interactive, responsive table displaying all logged trades retrieved from MongoDB Atlas sorted by date.
* **Update (Edit Entry)**: Pre-populated form to update existing trade details by unique Mongoose document `_id`.
* **Delete (Delete Record)**: Allows removing trade logs, featuring a client-side JavaScript confirmation dialog before execution.
* **Responsive UI**: Built using Bootstrap 5 with sticky footer layout and dynamic active link navbar highlighting.

---

## Technology Stack & Third-Party Dependencies

### Backend & Database
* **Node.js**: JavaScript runtime environment.
* **Express.js**: Backend web application framework and routing middleware.
* **MongoDB Atlas**: Cloud NoSQL document database.
* **Mongoose**: Object Data Modeling (ODM) library for MongoDB schema management.
* **dotenv**: Environment variable manager for protecting database credentials.

### Frontend & Styling Attributions
* **EJS (Embedded JavaScript)**: Server-side templating engine for modular views and partials.
* **Bootstrap 5 (3rd-Party Stylesheet)**: External CSS library used for responsive grid layout and UI styling (Source: [getbootstrap.com](https://getbootstrap.com/)).
* **Font Awesome 6 (3rd-Party Icons)**: External vector icon library (Source: [fontawesome.com](https://fontawesome.com/)).
* **Custom CSS (`public/Content/app.css`)**: Custom styling written to handle sticky footer viewport pin and inline code styling.

---

## Environment Variables & Security
Database credentials and URI connection strings are stored locally in a `.env` file and excluded from version control using `.gitignore` [3, 4]. In cloud deployment (Render), environment variables are injected directly through Render's secret environment dashboard.

---

### Course Materials & Technical Sources Reference

* **Application MVC Architecture & Express Server (`app.js`, `server.js`)**: Derived from course codebase references CRUD_Part-1, WebProject, and the MEAN Stack Development lecture materials.
* **MongoDB Atlas & Cloud Deployment (`config/db.js`)**: Follows the cloud database setup, database user authentication, and connection URI guidelines outlined in MongoDB Cloud Deployment.pdf and MongoDB.pptx.
* **Mongoose Schema & Document Model (`models/trade.js`)**: Built according to Mongoose schema construction and document mapping patterns in CRUD_Part-1 and MongoDB.pptx.
* **Express CRUD Routing Controller (`routes/trades.js`, `routes/index.js`)**: Implemented using Express Router methods (`find`, `create`, `findByIdAndUpdate`, `deleteOne`) detailed in CRUD_Part-1 and class lecture.
* **EJS View Templates & Partials (`views/`)**: Rendered using Embedded JavaScript (EJS) partial includes and dynamic syntax grounded in CRUD_Part-1 and class lecture notes.
* **Environment Variables & Credential Protection (`.gitignore`, `.env`)**: Configured following security practices for excluding `.env` files from version control as detailed in the course note *"Mastering .gitignore in Node.js Projects"*.
* **UI Layout, Font Icons & Styling (`public/Content/app.css`)**: Utilizes Bootstrap 5 and Font Awesome 6 libraries alongside custom CSS layout rules for sticky footers.