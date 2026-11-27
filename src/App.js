import { useState } from 'react';
import About from './components/About';
import Navbar from './components/Navbar';
import News from './components/News';

function App() {
  const [query, setQuery] = useState('');
  const isAbout = window.location.pathname === '/about';

  return (
    <>
      <Navbar isAbout={isAbout} onSearch={setQuery} />
      {isAbout ? <About /> : <News key={query} query={query} />}
    </>
  );
}

export default App;
