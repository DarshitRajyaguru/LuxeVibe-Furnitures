# LuxeVibe - Premium Furniture E-commerce

A modern, high-end furniture e-commerce application built with React, Vite, and Tailwind CSS.

## Features

- **Immersive UI**: Dark-themed aesthetic with smooth animations using `motion`.
- **Custom Cursor**: Interactive custom cursor experience.
- **Responsive Navigation**: Mobile-first navigation with blur effects and scroll locking.
- **Shopping Cart**: Fully functional cart with local storage persistence.
- **Product Filtering**: Category-based filtering and search functionality.
- **Professional Structure**: Organized directory structure following industry best practices.

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/luxevibe.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/
│   ├── layout/      # Navbar, Footer
│   └── ui/          # Reusable UI components (Buttons, Cards, etc.)
├── context/         # React Context (Cart, Auth, etc.)
├── hooks/           # Custom React Hooks
├── lib/             # Utility libraries (cn, etc.)
├── pages/           # Page components
├── types.ts         # TypeScript interfaces
└── constants.ts     # Global constants and mock data
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
