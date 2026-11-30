import { useState } from "react";

// Placeholder data (no real posters needed, cards use colored gradients)
const rows = [
  {
    title: "Trending Now",
    movies: [
      { id: 1, name: "Midnight Chase", color: "#8e1b1b" },
      { id: 2, name: "Ocean Deep", color: "#1b4f8e" },
      { id: 3, name: "The Last Signal", color: "#4b1b8e" },
      { id: 4, name: "Desert Road", color: "#8e5a1b" },
      { id: 5, name: "Paper Cities", color: "#1b8e5a" },
      { id: 6, name: "Night Shift", color: "#333a8e" },
    ],
  },
  {
    title: "Comedy",
    movies: [
      { id: 7, name: "Laugh Track", color: "#8e1b6b" },
      { id: 8, name: "Roommates", color: "#1b8e8e" },
      { id: 9, name: "Big Day Out", color: "#6b8e1b" },
      { id: 10, name: "Office Hours", color: "#8e3b1b" },
      { id: 11, name: "Second Try", color: "#1b3b8e" },
      { id: 12, name: "Family Dinner", color: "#5a1b8e" },
    ],
  },
];

const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #141414; color: #fff; font-family: Arial, Helvetica, sans-serif; }

  .navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 10;
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px 4%; background: linear-gradient(#000c, transparent); }
  .logo { color: #e50914; font-size: 1.8rem; font-weight: 800; letter-spacing: 1px; }
  .nav-right { display: flex; align-items: center; gap: 16px; }
  .nav-right input { background: #000a; border: 1px solid #777; color: #fff;
    padding: 6px 10px; border-radius: 4px; }
  .nav-right span { color: #ddd; font-size: 0.9rem; }

  .hero { height: 80vh; display: flex; flex-direction: column; justify-content: center;
    padding: 0 4%; background: linear-gradient(90deg, #000d 30%, #0000), linear-gradient(135deg, #5a0a0a, #141414); }
  .hero h1 { font-size: 3rem; max-width: 600px; margin-bottom: 12px; }
  .hero p { max-width: 480px; color: #ddd; line-height: 1.5; margin-bottom: 20px; }
  .btns { display: flex; gap: 12px; }
  .btn { border: 0; padding: 10px 24px; font-size: 1rem; font-weight: bold;
    border-radius: 4px; cursor: pointer; }
  .btn.play { background: #fff; color: #000; }
  .btn.info { background: #6d6d6eb3; color: #fff; }

  .rows { padding: 0 4% 40px; margin-top: -60px; position: relative; }
  .row { margin-bottom: 28px; }
  .row h2 { font-size: 1.2rem; margin-bottom: 10px; }
  .cards { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 8px; }
  .card { flex: 0 0 200px; height: 112px; border-radius: 4px; padding: 10px;
    display: flex; flex-direction: column; justify-content: flex-end;
    cursor: pointer; transition: transform 0.2s; position: relative; }
  .card:hover { transform: scale(1.08); z-index: 2; }
  .card strong { font-size: 0.95rem; }
  .card button { position: absolute; top: 6px; right: 6px; background: #000a;
    color: #fff; border: 1px solid #fff8; border-radius: 50%; width: 26px; height: 26px; cursor: pointer; }
  .empty { color: #999; }

  footer { text-align: center; color: #777; padding: 30px; font-size: 0.85rem; }
`;

function App() {
  const [search, setSearch] = useState("");
  const [myList, setMyList] = useState([]);

  // Typing in the search box
  function handleSearch(event) {
    setSearch(event.target.value);
  }

  // Check if a movie is already in My List
  function isInList(movie) {
    for (let i = 0; i < myList.length; i++) {
      if (myList[i].id === movie.id) {
        return true;
      }
    }
    return false;
  }

  // Add or remove a movie from My List
  function toggleList(movie) {
    if (isInList(movie)) {
      const newList = myList.filter(function (m) {
        return m.id !== movie.id;
      });
      setMyList(newList);
    } else {
      setMyList([...myList, movie]);
    }
  }

  // Does the movie name match the search text?
  function matchesSearch(movie) {
    return movie.name.toLowerCase().includes(search.toLowerCase());
  }

  // Build one card for a movie
  function renderCard(movie) {
    const inList = isInList(movie);

    function handleClick() {
      toggleList(movie);
    }

    return (
      <div
        key={movie.id}
        className="card"
        style={{ background: "linear-gradient(160deg, " + movie.color + ", #141414)" }}
      >
        <button
          onClick={handleClick}
          title={inList ? "Remove from My List" : "Add to My List"}
        >
          {inList ? "✓" : "+"}
        </button>
        <strong>{movie.name}</strong>
      </div>
    );
  }

  // Build one row (title + cards)
  function renderRow(row) {
    const filtered = row.movies.filter(matchesSearch);
    return (
      <section className="row" key={row.title}>
        <h2>{row.title}</h2>
        <div className="cards">
          {filtered.length === 0 ? (
            <p className="empty">No titles found.</p>
          ) : (
            filtered.map(renderCard)
          )}
        </div>
      </section>
    );
  }

  return (
    <>
      <style>{styles}</style>

      

      <header className="hero">
        <h1>Midnight Chase</h1>
        <p>
          A detective races against the clock to stop a heist that was planned
          years ago. Every clue leads to someone she trusts.
        </p>
        <div className="btns">
          <button className="btn play">▶ Play</button>
          <button className="btn info">More Info</button>
        </div>
      </header>

      <main className="rows">
        <section className="row">
          <h2>My List</h2>
          <div className="cards">
            {myList.length === 0 ? (
              <p className="empty">Click + on a title to add it here.</p>
            ) : (
              myList.map(renderCard)
            )}
          </div>
        </section>

        {rows.map(renderRow)}
      </main>

      <footer>Student project. Not affiliated with Netflix.</footer>
    </>
  );
}

export default App;