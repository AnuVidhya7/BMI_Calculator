import React, { useState } from 'react'

export default function Books() {
    const [book, setBook] = useState({
        isbn: '',
        Title: '',
        Author: '',
        Price: ''
    });
    const [books, setBooks] = useState([]);
    const [showBooks, setShowBooks] = useState(false);
    const addBook = () => {
        setBooks([...books, book]);
        setBook({
            isbn: '',
            Title: '',
            Author: '',
            Price: ''
        });
    };
    const viewBooks = () => {
        setShowBooks(true);
    };

    return (
        <div>

            <h2>Book Management</h2>

            isbn:
            <input
                type='number'
                value={book.isbn}
                onChange={(e) =>
                    setBook({ ...book, isbn: e.target.value })
                }
            />
            <br />

            Title:
            <input
                type='text'
                value={book.Title}
                onChange={(e) =>
                    setBook({ ...book, Title: e.target.value })
                }
            />
            <br />

            Author:
            <input
                type='text'
                value={book.Author}
                onChange={(e) =>
                    setBook({ ...book, Author: e.target.value })
                }
            />
            <br />

            Price:
            <input
                type='number'
                value={book.Price}
                onChange={(e) =>
                    setBook({ ...book, Price: e.target.value })
                }
            />
            <br />

            <button onClick={addBook}>Add Book</button>
            <button onClick={viewBooks}>View Books</button>

            <br /><br />

            {/* display books */}
            {showBooks && (
                <div>
                    <h3>Books List</h3>

                    {books.length === 0 ? (
                        <p>No books added</p>
                    ) : (
                        <ul>
                            {books.map((b, index) => (
                                <li key={index}>
                                    ISBN: {b.isbn} |
                                    Title: {b.Title} |
                                    Author: {b.Author} |
                                    Price: {b.Price}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}

        </div>
    )
}
