# Development Guide - Talent Management System

## 🎯 Project Overview

This Talent Management System is a comprehensive web application built to manage human resources, talent development, and career progression within an organization. The application features a modern, responsive design inspired by the PERMATA system.

## 🏗 Architecture

### Frontend Architecture
```
├── Authentication Layer (AuthContext)
├── Routing Layer (React Router v7)
├── Layout Layer (Sidebar Navigation)
├── Page Components
├── Shared Components
└── Data Layer (Mock Data)
```

### Technology Decisions

**React.js 19**: Latest stable version for optimal performance and modern features
**Vite**: Fast development server with HMR for improved developer experience
**TailwindCSS**: Utility-first CSS framework for rapid UI development
**React Router v7**: Latest routing solution with improved performance
**Context API**: Built-in React state management (preferred over Redux for simplicity)
**Lucide React**: Modern, customizable icon library
**Vitest**: Fast unit testing framework (Vite-native)
**Playwright**: Reliable E2E testing framework

## 📁 Project Structure

```
talent-management/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Layout.jsx              # Main layout with sidebar
│   │   └── ProtectedRoute.jsx      # Route protection wrapper
│   ├── context/
│   │   └── AuthContext.jsx         # Authentication state management
│   ├── data/
│   │   └── mockData.js            # Mock data for development
│   ├── pages/
│   │   ├── LoginPage.jsx          # Authentication page
│   │   ├── DashboardPage.jsx      # Main dashboard
│   │   ├── ProfilePage.jsx        # User profile management
│   │   ├── OrganizationPage.jsx   # Organization management
│   │   ├── TalentPage.jsx         # Talent management
│   │   └── CareerPage.jsx         # Career management
│   ├── tests/
│   │   ├── setup.js               # Test configuration
│   │   ├── *.test.jsx             # Unit tests
│   │   └── e2e/                   # E2E tests
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vitest.config.js
├── playwright.config.js
├── CHECKLIST.md
└── README.md
```

## 🔧 Development Workflow

### Setup Development Environment

1. **Prerequisites**
   ```bash
   node --version  # Should be v18+
   npm --version   # Should be v8+
   ```

2. **Installation**
   ```bash
   git clone <repository-url>
   cd talent-management
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   # Development Server Port
   VITE_PORT=3000
   
   # Application Environment  
   NODE_ENV=development
   ```

4. **Development Server**
   ```bash
   npm run dev
   # Opens at http://localhost:3000
   ```

### Code Standards

#### Component Structure
```jsx
import React, { useState, useEffect } from 'react';
import { SomeIcon } from 'lucide-react';

const ComponentName = ({ prop1, prop2 }) => {
  // State declarations
  const [state, setState] = useState(initialValue);
  
  // Effects
  useEffect(() => {
    // Effect logic
  }, [dependencies]);
  
  // Event handlers
  const handleEvent = () => {
    // Handler logic
  };
  
  // Render
  return (
    <div className="container-classes">
      {/* Component JSX */}
    </div>
  );
};

export default ComponentName;
```

#### TailwindCSS Conventions
```css
/* Button Styles */
.btn-primary {
  @apply bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200;
}

.btn-secondary {
  @apply bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors;
}

/* Card Styles */
.card {
  @apply bg-white rounded-lg shadow-sm border border-gray-100;
}
```

### Testing Strategy

#### Unit Testing (Vitest)
```jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ComponentName from '../ComponentName';

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('handles interactions', () => {
    render(<ComponentName />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(screen.getByText('Updated Text')).toBeInTheDocument();
  });
});
```

#### E2E Testing (Playwright)
```javascript
import { test, expect } from '@playwright/test';

test('user can login and navigate', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.fill('[placeholder="Username"]', 'melinda.utami');
  await page.fill('[placeholder="Password"]', 'permata123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/dashboard/);
});
```

## 📊 Data Management

### Mock Data Structure
```javascript
// users object for authentication
export const users = {
  'melinda.utami': {
    id: 1,
    username: 'melinda.utami',
    password: 'permata123',
    name: 'Melinda Rizki Utami',
    // ... other user properties
  }
};

// Organizational data
export const organizationData = {
  structure: { /* hierarchical org structure */ },
  departments: [ /* department list */ ]
};

// Talent data
export const talentsData = [
  {
    id: 1,
    name: 'John Doe',
    position: 'Software Engineer',
    skills: ['React', 'Node.js'],
    performance: 4.5,
    // ... other talent properties
  }
];

// Career paths
export const careerPathsData = [
  {
    id: 1,
    title: 'Software Engineer Career Path',
    levels: [ /* career progression levels */ ]
  }
];
```

### State Management with Context
```jsx
// AuthContext pattern
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (username, password) => {
    // Authentication logic
  };

  const logout = () => {
    // Logout logic
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

## 🎨 UI/UX Guidelines

### Design System

#### Colors
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f3ff',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        }
      }
    }
  }
}
```

#### Typography
- **Headings**: Use `font-bold` for h1, `font-semibold` for h2-h6
- **Body**: Use `font-normal` for regular text
- **Small Text**: Use `text-sm` for secondary information

#### Spacing
- **Containers**: Use `p-4 lg:p-6` for responsive padding
- **Components**: Use `space-y-4` or `space-x-4` for consistent spacing
- **Grids**: Use `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for responsive grids

### Responsive Design
```css
/* Mobile First Approach */
.responsive-container {
  @apply p-4;              /* Mobile: 16px padding */
  @apply md:p-6;           /* Tablet: 24px padding */
  @apply lg:p-8;           /* Desktop: 32px padding */
}

.responsive-grid {
  @apply grid grid-cols-1;     /* Mobile: 1 column */
  @apply md:grid-cols-2;       /* Tablet: 2 columns */
  @apply lg:grid-cols-3;       /* Desktop: 3 columns */
  @apply xl:grid-cols-4;       /* Large Desktop: 4 columns */
}
```

## 🚀 Deployment

### Build Process
```bash
# Production build
npm run build

# Preview production build
npm run preview

# Analyze bundle
npm run build && npx vite-bundle-analyzer dist
```

### Environment Configuration
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
        }
      }
    }
  }
});
```

### Deployment Platforms

#### Vercel
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm run build
# Drag and drop dist/ folder to Netlify
```

#### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json:
# "deploy": "npm run build && gh-pages -d dist"
npm run deploy
```

## 🐛 Debugging

### Development Tools
- **React DevTools**: Browser extension for React debugging
- **Vite DevTools**: Built-in HMR and error overlay
- **ESLint**: Code quality and error detection
- **Browser DevTools**: Network, Console, Elements inspection

### Common Issues

#### Import Errors
```javascript
// ❌ Wrong
import { Component } from './Component';

// ✅ Correct
import Component from './Component';
import { namedExport } from './utils';
```

#### State Updates
```javascript
// ❌ Wrong - Direct mutation
state.items.push(newItem);

// ✅ Correct - Immutable update
setState(prev => [...prev, newItem]);
```

#### Effect Dependencies
```javascript
// ❌ Wrong - Missing dependencies
useEffect(() => {
  fetchData(userId);
}, []); // Missing userId dependency

// ✅ Correct - Complete dependencies
useEffect(() => {
  fetchData(userId);
}, [userId]);
```

## 📈 Performance Optimization

### Code Splitting
```javascript
// Lazy loading pages
const OrganizationPage = lazy(() => import('./pages/OrganizationPage'));

// Wrap in Suspense
<Suspense fallback={<div>Loading...</div>}>
  <OrganizationPage />
</Suspense>
```

### Bundle Analysis
```bash
# Analyze bundle size
npm run build
npx vite-bundle-analyzer dist
```

### Optimization Checklist
- [ ] Lazy load routes
- [ ] Optimize images
- [ ] Remove unused dependencies
- [ ] Enable gzip compression
- [ ] Implement caching strategies

## 🔒 Security Considerations

### Authentication
- Store JWT in httpOnly cookies (production)
- Implement proper session management
- Add CSRF protection
- Validate all user inputs

### Data Protection
- Sanitize user inputs
- Implement proper error handling
- Use HTTPS in production
- Regular security updates

---

**For detailed implementation examples, see the individual component files and test cases in the project.**
