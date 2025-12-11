import React, { useState, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

export default function Navbar({ dark, setDark, showToast }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  function submitSearch(e) {
    e.preventDefault();
    // navigate to articles with query param
    navigate(`/articles?q=${encodeURIComponent(q || "")}`);
    setSearchOpen(false);
    if (showToast) showToast("Search applied", q ? `Showing results for "${q}"` : "Showing all articles");
  }

  function openSearch() {
    setSearchOpen(true);
    setTimeout(() => inputRef.current && inputRef.current.focus(), 80);
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">abhinav bajpai</Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>

          <div
            className="dropdown"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <span className="dropdown-btn">Articles ▼</span>
            {open && (
              <div className="dropdown-menu" role="menu">
                <Link to="/articles">All Articles</Link>
                <Link to="/articles?q=trending">Trending</Link>
                <Link to="/articles?q=latest">Latest</Link>
              </div>
            )}
          </div>

          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>

          {/* Search */}
          <form onSubmit={submitSearch} className="search-wrap" style={{ marginLeft: 10 }}>
            <input
              ref={inputRef}
              className={`search-input ${searchOpen ? "expanded" : ""}`}
              placeholder="Search articles..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setSearchOpen(true)}
            />
            {!searchOpen && (
              <button type="button" className="search-icon" aria-label="Open search" onClick={openSearch}>
                🔍
              </button>
            )}
            {searchOpen && (
              <button type="submit" className="search-icon" aria-label="Submit search">↵</button>
            )}
          </form>

          {/* Dark toggle */}
          <button
            className="dark-toggle"
            onClick={() => {
              setDark(!dark);
              if (showToast) showToast("Theme switched", !dark ? "Dark mode enabled" : "Light mode enabled");
            }}
            aria-label="Toggle theme"
            style={{ marginLeft: 8 }}
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </nav>
      </div>
    </header>
  );
}
