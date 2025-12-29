# 🚀 NotesSaver - Without Redux

A modern notes/paste management app built with **React + Context API** (No Redux!).

## ✨ Features

- ✅ Create, Read, Update, Delete notes/pastes
- ✅ Search and filter pastes
- ✅ Copy to clipboard
- ✅ Share links
- ✅ Auto-save to localStorage
- ✅ Beautiful dark theme UI
- ✅ Toast notifications
- ✅ Responsive design

## 🎯 Why No Redux?

This app uses React's built-in **Context API** instead of Redux Toolkit because:
- ✅ Simpler and easier to understand
- ✅ Less boilerplate code
- ✅ Perfect for small to medium apps
- ✅ Uses only React features (no external state libraries)

## 📁 Project Structure

```
notessaver-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Home.jsx           # Create/Edit paste page
│   │   ├── Paste.jsx          # All pastes list
│   │   ├── Viewpaste.jsx      # View single paste
│   │   └── Navbar.jsx         # Navigation
│   ├── PasteContext.jsx       # State management (replaces Redux)
│   ├── App.jsx                # Router setup
│   ├── App.css
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Open Browser

Visit: `http://localhost:5173`

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.26.0",
  "react-hot-toast": "^2.4.1",
  "react-icons": "^5.3.0"
}
```

**No Redux packages needed!**

## 🎓 Understanding the Code

### PasteContext.jsx - The Brain

This single file replaces all Redux code:

```javascript
// Create context
const PasteContext = createContext();

// Custom hook
export const usePaste = () => useContext(PasteContext);

// Provider with state and functions
export const PasteProvider = ({ children }) => {
  const [pastes, setPastes] = useState([]);
  
  const addPaste = (paste) => {
    setPastes([...pastes, paste]);
  };
  
  return (
    <PasteContext.Provider value={{ pastes, addPaste }}>
      {children}
    </PasteContext.Provider>
  );
};
```

### Using in Components

```javascript
import { usePaste } from '../PasteContext';

const MyComponent = () => {
  // Get state and functions
  const { pastes, addPaste, updatePaste, deletePaste } = usePaste();
  
  // Use them directly!
  addPaste(newPaste);
};
```

**No dispatch, no actions, no reducers!**

## 🔑 Key Concepts

### 1. Context API
Global state that any component can access:
```javascript
// Create
const MyContext = createContext();

// Provide
<MyContext.Provider value={data}>

// Consume
const data = useContext(MyContext);
```

### 2. State Management
Simple useState with localStorage:
```javascript
const [pastes, setPastes] = useState(() => {
  const saved = localStorage.getItem('pastes');
  return saved ? JSON.parse(saved) : [];
});

// Auto-save
useEffect(() => {
  localStorage.setItem('pastes', JSON.stringify(pastes));
}, [pastes]);
```

### 3. Functions Instead of Actions
Direct function calls:
```javascript
// Redux way:
dispatch(addToPastes(paste));

// Context way:
addPaste(paste);
```

## 🎨 Available Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🌐 Routes

- `/` - Home (Create/Edit paste)
- `/pastes` - All pastes list
- `/pastes/:id` - View single paste

## 💾 Data Persistence

All pastes are saved to browser's `localStorage`:
- Automatic save on every change
- Persists across browser sessions
- No backend needed

## 🎯 Common Tasks

### Add a New Feature

1. Add function to `PasteContext.jsx`:
```javascript
const duplicatePaste = (pasteId) => {
  const original = pastes.find(p => p._id === pasteId);
  setPastes([...pastes, { ...original, _id: Date.now() }]);
};
```

2. Add to context value:
```javascript
const value = { 
  pastes, 
  addPaste, 
  duplicatePaste  // Add here
};
```

3. Use in component:
```javascript
const { duplicatePaste } = usePaste();
duplicatePaste(pasteId);
```

### Debug State

Just add console.log:
```javascript
const { pastes } = usePaste();
console.log('Current pastes:', pastes);
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **React Hot Toast** - Notifications
- **React Icons** - Icons
- **Context API** - State management

## 📚 Learning Resources

- [React Context Docs](https://react.dev/learn/passing-data-deeply-with-context)
- [React Hooks](https://react.dev/reference/react)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## 🐛 Troubleshooting

**Pastes not saving?**
- Check localStorage is enabled in browser
- Check browser console for errors

**Build errors?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

**Port already in use?**
- Change port in `vite.config.js`:
```javascript
export default defineConfig({
  server: { port: 3000 }
})
```

## 🎉 You're Ready!

Just run:
```bash
npm install
npm run dev
```

And start coding! No Redux complexity needed! 🚀

---

Made with ❤️ using React Context API (No Redux!)
