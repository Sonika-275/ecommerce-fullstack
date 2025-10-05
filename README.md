# E-Commerce Web Application

Developed during my **internship at Hexaware**, this project allows users to **register, browse products, manage a shopping cart, place orders, and leave reviews**.  
It demonstrates **end-to-end web development**, including backend API design, frontend implementation, and database integration.

## Tech Stack

- **Frontend**: React.js, Bootstrap, Axios  
- **Backend**: FastAPI, Python  
- **Database**: SQLite  
- **Authentication**: JWT tokens  
- **ORM**: SQLAlchemy  
- **Password Security**: Passlib

## Features

- User authentication (register/login) with secure password hashing  
- Product CRUD operations (create, read, update, delete)  
- Shopping cart (add, update, remove items)  
- Order preview and dashboard for confirmed orders  
- Product reviews with ratings and comments  
- Search and filter products by category  
- Responsive UI built with React and Bootstrap  
- RESTful API backend using FastAPI


##  Setup 

### 1. Clone the Repository

git clone https://github.com/Sonika-275/ecommerce-fullstack.git  
cd [ecommerce-fullstack]    


### 2. Backend (FastAPI)
  #### a) Create a virtual environment
 
  python -m venv venv  
  venv\Scripts\activate  

  #### b) Install Dependencies
  pip install -r requirements.txt  

  **Dependencies include:**

  - FastAPI – Web framework

  - SQLAlchemy – ORM for database

  - Passlib – Password hashing

  - Pydantic – Data validation

  - Uvicorn – ASGI server to run FastAPI

   #### c) Run the Backend Server
  uvicorn app.main:app --reload


###  3. Database
- The project uses SQLite as the database (auto-created when you run the backend).
- All tables are handled using SQLAlchemy ORM.

###  4. Frontend (React.js)
#### a) Navigate to Frontend Folder
cd ecom-frontend  
#### b) Install Node.js Dependencies  
npm install
#### c) Run the Frontend
npm start

## Project Structure

### Backend (`/ecom-backend`)

- `dto/` – Pydantic schemas for request/response  
- `controller/` – Contains route logic and endpoint controllers
- `models/` – SQLAlchemy models for database tables
- `database.py` – Database connection setup
- `main.py` – FastAPI app with routes for users, products, cart, reviews  


### Frontend (`/ecom-frontend`)
- `components/` – Category filter , Product card
- `context/` – UserContext, CartContext for global state  
- `pages/` – Home, Login, Register, ProductDetail, Cart, Dashboard etc.
- `services/` – API services for backend communication  

## Learning Outcomes

During this project, I learned to:

- Build REST APIs using FastAPI.

- Connect frontend (React) and backend (FastAPI).

- Manage state using React Context.

- Implement CRUD operations for users, products, and carts.

## Author

Sonika P  
GitHub: https://github.com/Sonika-275  
LinkedIn:www.linkedin.com/in/sonika-p  
Email: sonikap.275@gmail.com




