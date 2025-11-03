const books = [
    { id: 1, title: "Book 1", cover: "/images/book1.jpg" },
    { id: 2, title: "Book 2", cover: "/images/book2.jpg" },
    // Add more books
  ];
  
  const BookGrid = () => (
    <section className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Kindle eBooks</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {books.map(book => (
          <div key={book.id} className="text-center">
            <img src={book.cover} alt={book.title} className="rounded shadow-md hover:scale-105 transition" />
            <p className="mt-2">{book.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
  export default BookGrid;
  