
# Tech House E-Commerce

A modern, professional, and responsive e-commerce application built with React, TypeScript, and Tailwind CSS.

## Overview

Tech House is a premium electronics retailer featuring a clean, minimalist design inspired by high-end tech brands. This application includes a full shopping experience with product browsing, filtering, cart management, and user profiles.

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **State Management**: React Context API

## Features

- **Responsive Design**: Mobile-first approach working seamlessly across all devices
- **Product Catalog**: Filterable and sortable product grid
- **Shopping Cart**: Real-time cart management with quantity controls
- **Product Details**: Rich product pages with galleries and specifications
- **Search**: Instant product search functionality
- **User Profile**: Dashboard for order history and settings
- **Support**: Contact forms and FAQ sections

## Folder Structure

```
src/
├── components/     # Reusable UI components (Button, Input, Navbar, etc.)
├── context/        # Global state management (CartContext)
├── data/          # Mock data and types
├── pages/         # Page components (Home, Shop, Cart, etc.)
├── App.tsx        # Main application component with routing
└── index.tsx      # Entry point
```

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Design System

- **Colors**: Blue-600 (Primary), Orange-600 (Accents), Gray Scale (Neutrals)
- **Typography**: Sans-serif, clean, readable
- **Spacing**: 8pt grid system
- **Radius**: Rounded-3xl for cards, Rounded-full for buttons
```
