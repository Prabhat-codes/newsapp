import { useState } from 'react';

const Navbar = ({ isAbout, onSearch }) => {
  const [text, setText] = useState('');

  const submit = (event) => {
    event.preventDefault();
    onSearch(text.trim());
  };

  return (
    <nav className="navbar navbar-expand bg-body-tertiary">
      <div className="container flex-wrap gap-2">
        <a className="navbar-brand" href="/">News App</a>
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <a className={`nav-link ${isAbout ? '' : 'active'}`} href="/">Home</a>
          </li>
          <li className="nav-item">
            <a className={`nav-link ${isAbout ? 'active' : ''}`} href="/about">About</a>
          </li>
        </ul>
        {!isAbout && (
          <form className="d-flex" role="search" onSubmit={submit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search stories"
              aria-label="Search stories"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
