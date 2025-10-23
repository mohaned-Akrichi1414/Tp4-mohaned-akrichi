import React from "react";
import { UserProvider } from "./context/UserContext.jsx";
import UserProfile from "./components/UserProfile.jsx";
import Notifications from "./components/Notifications.jsx";
import NotificationCounter from "./components/NotificationCounter.jsx";

function App() {
  return (
    <UserProvider>
      <div style={{ fontFamily: 'Arial', padding: 20 }}>
        <h1>Application React - TP Hooks</h1>
        <UserProfile />
        <Notifications />
        <NotificationCounter />
      </div>
    </UserProvider>
  );
}

export default App;
