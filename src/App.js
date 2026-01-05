import React, { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import AppNavbar from './components/AppNavbar';

function App() {
  const { isLoggedIn, user, login, logout } = useContext(AuthContext);

  return (
    <>
      <AppNavbar
        isLoggedIn={isLoggedIn}
        user={user}
        login={login}
        logout={logout}
      />
    </>
  );
}

export default App;
