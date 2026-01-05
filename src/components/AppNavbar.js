import React from 'react';
import { Navbar, Container, Button } from 'react-bootstrap';

function AppNavbar({ isLoggedIn, user, login, logout }) {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>React Auth App</Navbar.Brand>

        {isLoggedIn ? (
          <>
            <Navbar.Text className="me-3">
              Welcome, {user.name}
            </Navbar.Text>
            <Button variant="outline-light" onClick={logout}>
              Logout
            </Button>
          </>
        ) : (
          <Button variant="outline-light" onClick={login}>
            Login
          </Button>
        )}
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
