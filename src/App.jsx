import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import Navbar from './component/Navbar';

const App = () => {
  return (
    <div>
      <Navbar />
      <main className='min-h-screen'>
        <Outlet />
      </main>

    </div>
  );
};

export default App;