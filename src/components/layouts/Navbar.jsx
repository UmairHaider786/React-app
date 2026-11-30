// Navbar component: logo, search box and My List counter.
// Props:
//   search          - current text in the search box
//   onSearchChange  - function called when the user types
//   listCount       - number of titles in My List

const navStyles = `
  .navbar { top: 0; left: 0; right: 0; z-index: 10;
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px 4%; background: linear-gradient(#000c, transparent); }
  .logo { color: #e50914; font-size: 1.8rem; font-weight: 800; letter-spacing: 1px; }
  .nav-right { display: flex; align-items: center; gap: 16px; }
  .nav-right input { background: #000a; border: 1px solid #777; color: #fff;
    padding: 6px 10px; border-radius: 4px; }
  .nav-right span { color: #ddd; font-size: 0.9rem; }
`;

function Navbar(props) {
  return (
    <>
      <style>{navStyles}</style>
      <nav className="navbar">
        <div className="logo">NETFLIX</div>
        <div className="nav-right">
          <input
            type="text"
            placeholder="Search titles"
            value={props.search}
            onChange={props.onSearchChange}
          />
          <span>My List: {props.listCount}</span>
        </div>
      </nav>
    </>
  );
}

export default Navbar;