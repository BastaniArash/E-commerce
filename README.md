<div align="center">

# 🛒 E-Commerce Platform

### Modern E-Commerce Application & Admin Dashboard

A React and TypeScript e-commerce application featuring
a customer storefront, admin dashboard, REST API integration,
and role-based client-side routing.

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)

[Features](#features) ·
[Tech Stack](#tech-stack) ·
[Installation](#getting-started) ·
[Project Structure](#project-structure) ·
[Author](#author)

</div>

---

## Overview

This project is a front-end e-commerce application built
with React, TypeScript, and Tailwind CSS.

It combines a customer-facing online store with an
administration panel for managing products, users,
orders, and sales information.

The project focuses on reusable components, API-driven
interfaces, responsive layouts, and maintainable
front-end architecture.

---

## Features

### 🛍️ Customer Storefront

- User registration and login
- Product browsing
- Individual product detail pages
- Shopping cart
- Favorite products
- Checkout interface
- User profile
- Order history and order details

### 📊 Admin Dashboard

- Sales dashboard and data visualization
- Product listing and pagination
- Product creation and editing
- Product image upload
- Category selection
- User management interface
- Order management
- Individual order details

### 🔐 Authentication & Navigation

- Authentication flow
- Protected user routes
- Admin-only client-side routes
- Dynamic routing
- Custom 404 page

### 🎨 User Interface

- Responsive layouts
- Reusable React components
- Form handling
- Toast notifications
- Interactive data charts
- Product sliders

---

## Tech Stack

### Front-End

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)

### Libraries & Development Tools

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based UI development |
| TypeScript | Static typing |
| Tailwind CSS 4 | Styling and responsive layouts |
| React Router | Client-side navigation |
| Axios | REST API communication |
| React Hook Form | Form management |
| Recharts | Data visualization |
| React Hot Toast | User notifications |
| React Icons | UI icons |
| Swiper | Interactive sliders |
| Vite | Development and build tooling |
| ESLint | Code quality |

---

## Project Structure

```text
E-commerce/
├── public/
├── src/
│   ├── api/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── layout/
│   ├── pages/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .gitignore
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.ts
└── README.md
```

| Directory | Responsibility |
| --- | --- |
| api | API communication |
| assets | Static assets |
| components | Reusable UI components |
| context | Shared application state |
| layout | Layouts and route protection |
| pages | Customer and admin pages |

---

## Application Architecture

```mermaid
flowchart TD
    A[React Application] --> B[React Router]
    B --> C[Customer Storefront]
    B --> D[Admin Dashboard]
    C --> E[Reusable Components]
    D --> E
    C --> F[Context and API Layer]
    D --> F
    F --> G[REST API]
```

---

## Getting Started

### Prerequisites

- Node.js 22.12+ recommended
- npm
- Git
- Backend API is optional for the portfolio demo

### 1. Clone the repository

```bash
git clone https://github.com/BastaniArash/E-commerce.git
cd E-commerce
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create or update a `.env.local` file in the project root.

```env
VITE_APP_BASE_URL=https://your-backend-api-url
```

For the standalone demo, omit the backend URL or set `VITE_APP_DEMO=true`.

Demo accounts: `customer@example.test` and `admin@example.test`, both with password `demo123`. These are fictional accounts; never enter real credentials. The demo currently supports browsing and basic dashboard reads, not real payments or complete CRUD.

For API mode, replace the example URL with your actual backend API URL.

The application requires a compatible backend API for
authentication, products, orders, and dashboard data.

Do not store private API keys or secrets in Vite
environment variables.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal,
typically:

```text
http://localhost:5173
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

---

## Technical Highlights

This project demonstrates practical experience with:

- Component-based front-end architecture
- TypeScript in React applications
- REST API integration
- Shared state using React Context
- Client-side route protection
- Form management
- Dashboard data visualization
- Product management interfaces
- Responsive web development

---

## Roadmap

- [ ] Deploy a public live demo
- [ ] Add application screenshots
- [ ] Add automated tests
- [ ] Improve accessibility
- [ ] Improve loading and error states
- [ ] Optimize performance
- [ ] Configure CI/CD

---

## Author

### Arash Bastani

Front-End Developer based in the Netherlands.

Passionate about React, TypeScript, modern web
development, and building intuitive digital experiences.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/arash-bastani)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/BastaniArash)

---

<div align="center">

⭐ If you find this project interesting, consider giving it a star!

</div>
