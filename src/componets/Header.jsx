const Header = () => {
  return (
    <div className="header">
      <div>
        <h2>Good night, Astridtech 🌙</h2>
        <p>Working late? Don’t forget to rest! 😴</p>
      </div>

      <div className="header-actions">
        <button className="expiry">Expiry: 12 Feb 2026</button>
        <button className="filter">Filters</button>
      </div>
    </div>
  );
};

export default Header;