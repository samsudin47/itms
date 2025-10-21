# 🏢 PERMATA Talent Management System

Aplikasi manajemen talent yang elegan dan user-friendly dibangun dengan React.js dan TailwindCSS. Sistem ini dirancang untuk memudahkan pengelolaan talent, karir, dan organisasi dengan antarmuka yang intuitif dan responsif.

![Talent Management System](https://via.placeholder.com/800x400/7c3aed/ffffff?text=PERMATA+Talent+Management)

## ✨ Fitur Utama

### Phase 1: Authentication & Foundation ✅
- [x] **Login System** - Sistem autentikasi dengan UI elegan
- [x] **Protected Routes** - Perlindungan halaman dengan authentication
- [x] **Responsive Layout** - Design responsif untuk desktop dan mobile
- [x] **Navigation System** - Sidebar navigation dengan state management

### Phase 2: Dashboard & Profile ✅
- [x] **Dashboard Home** - Welcome card, statistik performance, announcements, timeline
- [x] **Profile Management** - View dan edit profil personal, skills management
- [x] **User Statistics** - Performance metrics dan team information

### Phase 3: Management Features ✅
- [x] **Organization Management** - Struktur organisasi dan department management
- [x] **Talent Management** - Listing talent, performance tracking, skills assessment
- [x] **Career Management** - Career path visualization dan development plans

### Phase 4: Testing & Optimization �
- [x] **Unit Testing** - Component testing dengan Vitest
- [ ] **E2E Testing** - End-to-end testing dengan Playwright
- [ ] **Performance** - Optimization dan accessibility testing

## Development Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Create or edit the `.env` file in the root directory:
   ```env
   # Development Server Port
   VITE_PORT=3000
   
   # Application Environment
   NODE_ENV=development
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Access the application at: http://localhost:3000

4. **Build for Production**
   ```bash
   npm run build
   ```

5. **Run Tests**
   ```bash
   # Unit tests
   npm run test
   
   # E2E tests
   npm run test:e2e
   ```

## 🔐 Demo Login

Untuk mencoba aplikasi, gunakan kredensial berikut:

```
Username: melinda.utami
Password: permata123
```

## 🛠 Tech Stack

- **Frontend**: React.js 18 dengan Vite
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **State Management**: React Context API
- **Build Tool**: Vite
- **Testing**: Vitest + Playwright (upcoming)

## 📁 Struktur Project

```
src/
├── components/          # Komponen yang dapat digunakan ulang
│   ├── Layout.jsx      # Layout utama dengan sidebar
│   └── ProtectedRoute.jsx
├── pages/              # Halaman-halaman utama
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   └── ProfilePage.jsx
├── context/            # React Context providers
│   └── AuthContext.jsx
├── data/               # Mock data dan API utilities
│   └── mockData.js
└── utils/              # Helper functions
```

## 🎨 Design System

### Colors
- **Primary**: Purple gradients (#7c3aed to #3b82f6)
- **Secondary**: Gray scales untuk text dan backgrounds
- **Accent**: Green untuk success, Red untuk errors

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Cards**: Rounded corners dengan subtle shadows
- **Buttons**: Gradient backgrounds dengan hover effects
- **Form Fields**: Clean design dengan focus states
- **Navigation**: Intuitive sidebar dengan active states

## 📱 Responsive Design

Aplikasi dirancang mobile-first dengan breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🧪 Testing

### Running Tests
```bash
# Unit tests
npm run test

# E2E tests (upcoming)
npm run test:e2e

# Coverage
npm run test:coverage
```

## 📈 Development Progress

### ✅ Completed (Phase 1-2)
- Setup project dengan Vite + React + TailwindCSS
- Authentication system dengan Context API
- Responsive layout dengan sidebar navigation
- Dashboard dengan user statistics dan timeline
- Profile management dengan edit functionality
- Mock data untuk development

### 🔄 In Progress (Phase 3)
- Organization management pages
- Talent management features
- Career management system

### 📋 Upcoming (Phase 4)
- Unit testing implementation
- E2E testing dengan Playwright
- Performance optimization
- Accessibility improvements

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👥 Team

- **Frontend Developer**: Senior Developer
- **UI/UX Designer**: Design System Team
- **Project Manager**: Development Team Lead

## 🔮 Roadmap

- **Q3 2025**: Complete core features (Organization, Talent, Career Management)
- **Q4 2025**: Advanced analytics dan reporting
- **Q1 2026**: Mobile app development
- **Q2 2026**: API integration dan real-time features

---

**PERMATA Talent Management System** - Transforming talent management with modern technology and elegant design.+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
