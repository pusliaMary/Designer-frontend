Olesya Martin Interior Design — Portfolio & Admin Platform

A commercial fullstack web application built for an interior designer to showcase portfolio projects and manage heavy media content through a private admin dashboard.
🔗 Live Demo: https://designer-olesya-martin.netlify.app/

🌟 Key Features

• Portfolio Showcase: Responsive gallery with custom image display logic, filtering, and pagination optimized for high-resolution interior photography.
• Private Admin Dashboard: Full CRUD functionality for managing portfolio cases, descriptions, and multi-image uploads.
• Optimized State & Caching: Client-side state management and data fetching powered by Redux Toolkit & RTK Query, featuring automated cache invalidation upon admin updates.
• Enterprise-Grade Security: Stateless authentication built with JWT (jose) and HttpOnly / SameSite Cookies to eliminate XSS and CSRF vulnerabilities.
• Resilient Media & Data Storage: Automated image optimization and cloud delivery via Cloudinary, backed by MongoDB (with local fallback storage for high availability).

🛠 Tech Stack

• Frontend: JavaScript (ES6+), React, Redux Toolkit, RTK Query, Vite, HTML5, CSS3 (SASS), Mobile-first
• Backend: Node.js, Express.js, REST API (multipart/form-data), Zod validation
• Database & Cloud: MongoDB, Cloudinary
• Security: JWT (jose), HttpOnly Cookies, CORS, CSRF protection
• Tooling & Workflow: Git, Husky, Commitlint, ESLint

👨‍💻 My Role & Contributions

• Team Coordination: Led a team of 4 developers (task distribution, deadline tracking, code reviews, and troubleshooting).
• Frontend Architecture: Built the client-side portfolio gallery, pagination logic, and the private admin dashboard.
• Backend Recovery & Migration: Rebuilt the server-side application from scratch in Node.js/Express and migrated legacy auth to modern jose JWT standards.
• Deployment: Successfully launched the project into production.

🚀 Getting Started

1. Clone the repository:bash
git clone https://github.com/pusliaMary/Designer-frontend.git

2. Install dependencies:bash
npm install
3. Configure environment variables:
Create .env.development based on your API and Cloudinary credentials.
4. Run the development server:bash
npm run dev
