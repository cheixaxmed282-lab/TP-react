import { useState } from "react";
import BookCard from "./Components/BookCard";

function App() {
  const [books, setBooks] = useState([
    { id: 1, titre: "Le Petit Prince", auteur: "Saint-Exupéry", estDisponible: true },
    { id: 2, titre: "L'Étranger", auteur: "Albert Camus", estDisponible: true },
    { id: 3, titre: "Une si longue lettre", auteur: "Mariama Bâ", estDisponible: false },
    { id: 4, titre: "Les Misérables", auteur: "Victor Hugo", estDisponible: true },
  ]);
  const [titre, setTitre] = useState("");
  const [auteur, setAuteur] = useState("");

  const nbDisponibles = books.filter((b) => b.estDisponible).length;

  const onClickEmprunt = (bookId) => {
    setBooks(
      books.map((book) =>
        book.id === bookId
          ? { ...book, estDisponible: !book.estDisponible }
          : book
      )
    );
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (titre.trim() === "" || auteur.trim() === "") return;

    setBooks([
      ...books,
      { id: Date.now(), titre, auteur, estDisponible: true },
    ]);
    setTitre("");
    setAuteur("");
  };

  return (
    <div>
      <h1>Bibliothèque : {nbDisponibles} livre(s) disponible(s)</h1>

      <form onSubmit={onSubmit} style={{ margin: "10px" }}>
        <input
          type="text"
          placeholder="Titre"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
        <input
          type="text"
          placeholder="Auteur"
          value={auteur}
          onChange={(e) => setAuteur(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>

      {books.map((book) => (
        <BookCard
          key={book.id}
          titre={book.titre}
          auteur={book.auteur}
          estDisponible={book.estDisponible}
          onClickEmprunt={() => onClickEmprunt(book.id)}
        />
      ))}
    </div>
  );
}

export default App;