import React from 'react';
import logo from './logo.jpg';

function App() {
  return (
    <>
      <header>
        <img src={logo} alt="Holberton logo" />
        <h1>School dashboard</h1>
      </header>

      <main>
        <p>Login to access the full dashboard</p>
      </main>

      <footer>
        <p>Copyright - Holberton School</p>
      </footer>
    </>
  );
}

export default App;