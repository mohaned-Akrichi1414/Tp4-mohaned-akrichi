import React from 'react';
import Time from './Time';
import { ThemeProvider } from './ThemeContext';
import ThemeToggle from './ThemeContext';
import UserList from './UserList';

function App() {
  return (
    <div>
      <h1>TP React - Hooks</h1>

      <h2>Exercice 1 : useEffect</h2>
      <Time />

      <h2>Exercice 2 : useContext</h2>
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>

      <h2>Exercice 3 : Appel API</h2>
      <UserList />
    </div>
  );
}

export default App;
