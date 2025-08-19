# Task Tracker - School Management System

A comprehensive task management system designed for schools, allowing teachers and students to track assignments, deadlines, and progress.

## 🚀 Features

- **Role-based Access Control**: Students, Teachers, and Administrators
- **Task Management**: Create, assign, track, and manage tasks
- **Real-time Dashboard**: Visual overview of task progress and statistics
- **User Management**: Profile management and user administration
- **Notification System**: Stay updated with task assignments and updates
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🏗️ Project Structure

```
task-tracker/
├── src/
│   ├── assets/              # Images and static assets
│   ├── Components/          # Reusable UI components
│   ├── contexts/            # React contexts (Auth, etc.)
│   ├── hooks/               # Custom React hooks
│   ├── models/              # Data models and classes
│   ├── Pages/               # Main application pages
│   ├── Popups/              # Modal and popup components
│   ├── services/            # API and data services
│   ├── Styles/              # CSS stylesheets
│   ├── types/               # Constants and type definitions
│   ├── utils/               # Utility functions
│   ├── App.jsx              # Main application component
│   └── main.jsx             # Application entry point
├── BACKEND_BLUEPRINT.md     # Backend development guide
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## 🛠️ Technology Stack

### Frontend
- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Framer Motion** - Smooth animations
- **CSS Modules** - Scoped styling

### Development Tools
- **ESLint** - Code linting and formatting
- **Axios** - HTTP client for API calls
- **React Icons** - Icon library

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 👥 User Roles

### Student (Role 1)
- View assigned tasks
- Update task progress
- Manage personal profile
- View notifications

### Teacher (Role 2)
- All student permissions
- Create and assign tasks
- Edit task details
- View student progress
- Manage class members

### Administrator (Role 3)
- All teacher permissions
- User management
- System configuration
- Analytics and reporting

## 🗂️ Key Components

### Authentication System
- JWT-based authentication
- Role-based access control
- Protected routes
- Persistent login state

### Task Management
- Create, edit, and delete tasks
- Assign tasks to users
- Track task progress
- Set priorities and deadlines

### Dashboard
- Task statistics overview
- Progress tracking
- Filter and search tasks
- Quick actions

## 🔌 API Integration

The application is designed to work with a RESTful backend API. See `BACKEND_BLUEPRINT.md` for detailed backend specifications.

### Current State
- Uses mock data service for development
- Ready for backend integration
- Structured API service layer
- Error handling and loading states

### Backend Requirements
- Node.js + Express.js
- PostgreSQL database
- JWT authentication
- RESTful API endpoints

## 🎨 Styling

- **Global CSS** - Base styles and variables
- **Component CSS** - Scoped component styles
- **Responsive Design** - Mobile-first approach
- **Modern UI** - Clean and intuitive interface

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interactions
- Adaptive layouts

## 🚀 Development Workflow

1. **Feature Development**
   - Create feature branch
   - Implement functionality
   - Add tests if applicable
   - Update documentation

2. **Code Quality**
   - Follow ESLint rules
   - Use consistent naming conventions
   - Add proper error handling
   - Include loading states

3. **Testing**
   - Test on multiple devices
   - Verify responsive behavior
   - Check accessibility
   - Validate user flows

## 🔒 Security Features

- Role-based access control
- Protected API endpoints
- Input validation
- Secure authentication flow

## 📊 Performance

- Lazy loading of components
- Optimized re-renders
- Efficient state management
- Minimal bundle size

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill process on port 5173
   npx kill-port 5173
   ```

2. **Dependencies issues**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Build errors**
   ```bash
   npm run lint
   # Fix any linting errors
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Standards
- Follow existing code style
- Add proper comments
- Include error handling
- Test your changes

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the backend blueprint

## 🔮 Future Enhancements

- Real-time notifications
- File upload support
- Advanced reporting
- Mobile app
- Calendar integration
- Email notifications

---

**Built with ❤️ for educational institutions**
