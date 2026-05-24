import { useEffect, useState } from "react";
import API from "../services/api";

function Books() {

  const [books, setBooks] = useState([]);

  useEffect(() => {

    fetchBooks();

  }, []);

  const fetchBooks = async () => {

    const res = await API.get("/books");

    setBooks(res.data);
  };

  return (
    <div className="container mt-5">

      <h2>Books</h2>

      <table className="table">

        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
          </tr>
        </thead>

        <tbody>

          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.isbn}</td>
            </tr>
          ))}

        </tbody>

      </table>
    </div>
  );
}

export default Books;