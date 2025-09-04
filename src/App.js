import './App.css';
import Login from './components/Login';
import { AuthProvider } from './contexts/AuthContext';
import ThemeProvider from './contexts/ThemeContext';

function App() {
  return (
   <ThemeProvider>
    <AuthProvider>
     <Login/>
   </AuthProvider>
   </ThemeProvider>
  );
}

export default App;
