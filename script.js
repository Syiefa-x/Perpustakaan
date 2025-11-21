// Fitur Search Buku di koleksi.html
const searchBar = document.getElementById("searchInput");
const bookList = document.getElementById("bookList");

if (searchBar) {
  searchBar.addEventListener("keyup", function () {
    const filter = searchBar.value.toLowerCase();
    const books = bookList.getElementsByClassName("book-card");

    Array.from(books).forEach((book) => {
      const title = book.querySelector("h3").innerText.toLowerCase();
      book.style.display = title.includes(filter) ? "block" : "none";
    });
  });
}

// Fitur Ubah Deskripsi di detail.html
const desc = document.getElementById("description");
const btnUbah = document.getElementById("ubahDeskripsiBtn");

if (btnUbah) {
  btnUbah.addEventListener("click", function () {
    desc.innerText = "Deskripsi berhasil diubah menggunakan DOM JavaScript!";
  });
}
