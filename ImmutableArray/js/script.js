// See the output of console.log right next to your code

// See the value of a variable simply by typing its name


const data = [
  {
    id: 1,
    title: "Lord Of the Rings",
    publication: "1954-07-29",
    author: "J.R.R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El Señor de los Anillos",
      chinese: "魔戒",
      french: "Le Seigneur des Anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 6551,
        reviewsCount: 452,
      },
    },
  },

  {
    id: 2,
    title: "Harry Potter and the Sorcerer's Stone",
    publication: "1997-06-26",
    author: "J.K. Rowling",
    genres: ["fantasy", "magic", "adventure", "fiction"],
    hasMovieAdaptation: true,
    pages: 309,
    translations: {
      spanish: "Harry Potter y la piedra filosofal",
      chinese: "哈利·波特与魔法石",
      french: "Harry Potter à l'école des sorciers",
    },
    reviews: {
      goodreads: {
        rating: 4.47,
        ratingsCount: 8901234,
        reviewsCount: 150230,
      },
      librarything: {
        rating: 4.38,
        ratingsCount: 12450,
        reviewsCount: 980,
      },
    },
  },

  {
    id: 3,
    title: "The Hobbit",
    publication: "1937-09-21",
    author: "J.R.R. Tolkien",
    genres: ["fantasy", "adventure", "fiction"],
    hasMovieAdaptation: true,
    pages: 310,
    translations: {
      spanish: "El Hobbit",
      chinese: "霍比特人",
      french: "Le Hobbit",
    },
    reviews: {
      goodreads: {
        rating: 4.27,
        ratingsCount: 3204567,
        reviewsCount: 58921,
      },
      librarything: {
        rating: 4.25,
        ratingsCount: 8450,
        reviewsCount: 620,
      },
    },
  },

  {
    id: 4,
    title: "Game of Thrones",
    publication: "1996-08-06",
    author: "George R.R. Martin",
    genres: ["fantasy", "political", "drama", "fiction"],
    hasMovieAdaptation: true,
    pages: 694,
    translations: {
      spanish: "Juego de Tronos",
      chinese: "权力的游戏",
      french: "Le Trône de fer",
    },
    reviews: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 2309876,
        reviewsCount: 48012,
      },
      librarything: {
        rating: 4.35,
        ratingsCount: 7120,
        reviewsCount: 0,
      },
    },
  },

  {
    id: 5,
    title: "The Alchemist",
    publication: "1988-01-01",
    author: "Paulo Coelho",
    genres: ["fiction", "philosophy", "adventure"],
    hasMovieAdaptation: false,
    pages: 208,
    translations: {
      spanish: "El Alquimista",
      chinese: "牧羊少年奇幻之旅",
      french: "L'Alchimiste",
    },
    reviews: {
      goodreads: {
        rating: 3.91,
        ratingsCount: 2456789,
        reviewsCount: 89045,
      },
      librarything: {
        rating: 3.85,
        ratingsCount: 5340,
        reviewsCount: 410,
      },
    },
  },

  {
    id: 6,
    title: "1984",
    publication: "1949-06-08",
    author: "George Orwell",
    genres: ["dystopian", "science-fiction", "political"],
    hasMovieAdaptation: true,
    pages: 328,
    translations: {
      spanish: "1984",
      chinese: "一九八四",
      french: "1984",
    },
    reviews: {
      goodreads: {
        rating: 4.19,
        ratingsCount: 3809123,
        reviewsCount: 72134,
      },
      librarything: {
        rating: 4.12,
        ratingsCount: 9021,
        reviewsCount: 690,
      },
    },
  },

  {
    id: 7,
    title: "To Kill a Mockingbird",
    publication: "1960-07-11",
    author: "Harper Lee",
    genres: ["classic", "fiction", "literature"],
    hasMovieAdaptation: true,
    pages: 281,
    translations: {
      spanish: "Matar a un ruiseñor",
      chinese: "杀死一只知更鸟",
      french: "Ne tirez pas sur l'oiseau moqueur",
    },
    reviews: {
      goodreads: {
        rating: 4.28,
        ratingsCount: 5401234,
        reviewsCount: 98012,
      },
      librarything: {
        rating: 4.2,
        ratingsCount: 6432,
        reviewsCount: 520,
      },
    },
  },

  {
    id: 8,
    title: "The Catcher in the Rye",
    publication: "1951-07-16",
    author: "J.D. Salinger",
    genres: ["classic", "fiction", "literature"],
    hasMovieAdaptation: false,
    pages: 277,
    translations: {
      spanish: "El guardián entre el centeno",
      chinese: "麦田里的守望者",
      french: "L'Attrape-cœurs",
    },
    reviews: {
      goodreads: {
        rating: 3.81,
        ratingsCount: 2904567,
        reviewsCount: 61234,
      },
      librarything: {
        rating: 3.75,
        ratingsCount: 5012,
        reviewsCount: 380,
      },
    },
  },

  {
    id: 9,
    title: "The Great Gatsby",
    publication: "1925-04-10",
    author: "F. Scott Fitzgerald",
    genres: ["classic", "fiction", "literature"],
    hasMovieAdaptation: true,
    pages: 180,
    translations: {
      spanish: "El gran Gatsby",
      chinese: "了不起的盖茨比",
      french: "Gatsby le Magnifique",
    },
    reviews: {
      goodreads: {
        rating: 3.93,
        ratingsCount: 4701234,
        reviewsCount: 85420,
      },
      librarything: {
        rating: 3.88,
        ratingsCount: 6200,
        reviewsCount: 460,
      },
    },
  },

  {
    id: 10,
    title: "Dune",
    publication: "1965-08-01",
    author: "Frank Herbert",
    genres: ["science-fiction", "adventure", "epic"],
    hasMovieAdaptation: true,
    pages: 412,
    translations: {
      spanish: "Duna",
      chinese: "沙丘",
      french: "Dune",
    },
    reviews: {
      goodreads: {
        rating: 4.25,
        ratingsCount: 1102345,
        reviewsCount: 34012,
      },
      librarything: {
        rating: 4.18,
        ratingsCount: 7100,
        reviewsCount: 530,
      },
    },
  },
];

function getBooks() {
  return data;
}

function getBook(id) {
  return data.find((d) => d.id === id);
}

// *********************  Destructuring
/*
const book = getBook(4);
const books = getBooks();

const myfavourite = books[5].title;

const { title, genres } = book;
const [first, second] = genres;

console.log(first, second);
*/

// *********************  Rest & Spread Operator
// <Rest oprator collects and spread operator expands>
/* const book = getBook(4);
const { genres } = book;
const [...others] = genres;

const updatedBook = { ...book, moviePublicationDate: "2001-12-19" };
*/

// *********************  Template Literals
/*
const book = getBook(4);
const { title, pages, author } = book;
const summary = `${title} is a book of ${pages} long book, was written by ${author}`;
console.log(summary);

const pageRange = pages > 1000 ? "over a thousand" : "under a thousand";
console.log(`the book has ${pageRange} pages`);
*/

// ********************* Arrow Function
/*
const book = getBook(4);

const { publication } = book;
//const str = publication;
const getYear = (str) => str.split("-")[0];
console.log(getYear(publication)); 
*/
// ********************* Short-Circuiting And Logical Operators: &&, ||, ??

/*
const book = getBook(4)
const { pages, hasMovieAdaptation }= book
const pageRange = pages > 1000 ? "over a thousand" : "under a thousand";
console.log(`the book has ${pageRange} pages, Total Pages: ${pages}`);
console.log(hasMovieAdaptation && "This book has a movie");


// falsy: 0, '', null, undefined

console.log("jonas" && "Some String");

console.log(0 && "Some String falsy");

console.log(true || "Some String");
console.log(false || "Some String");
console.log(book.translations.spanish);

const countWrong = book.reviews.librarything.reviewsCount || 'Zero Data'
console.log(countWrong)
*/

// ********************* Optional Chaining
/*
const book = getBook(3);
const { reviews,goodreads,reviewsCount } = book;
function getTotalReviewCount(book) {
    const goodreads = book.reviews?.goodreads?.reviewsCount;
    const librarything = book.reviews?.librarything?.reviewsCount ?? 0;
    librarything;
    return goodreads + librarything;
}
console.log(getTotalReviewCount(book))

*/

// ********************* Array Map Method

/*
const kitaab = getBooks();

const x = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((el) => el * 2)
//console.log(x);

const titles = kitaab.map((book) => book.title);
//console.log(titles);

const essentialData = kitaab.map((something) => ({
    title: something.title,
    author: something.author,
}))
console.log(essentialData);
*/

// ********************* Array Filter Method

/*
const kitaab = getBooks();

const longBooks = kitaab
    .filter((lbook) => lbook.pages < 500)
    .filter((lbook) => lbook.hasMovieAdaptation);
//console.log(longBooks);

const AdventureBooks = kitaab
    .filter((advbook) => advbook.genres.includes("adventure"))
    .map((book) => book.title);
console.log(AdventureBooks)
*/

// ********************* Array Reduce Method
/*
const kitaab = getBooks();

const pagesAllBooks = kitaab.reduce((acc, kitaab) => acc + kitaab.pages, 0);
console.log(pagesAllBooks);
*/
// ********************* Array Sort Method
/*
const x = [5, 4, 2, 9, 5, 7, 3, 1]
const sorted = x.sort((a,b)=> a-b);
console.log(sorted);
*/



// *********************** Immutable Array

const newBook = {
    id: 11,
    title: "Will,Time and You",
    publication: "2026-08-01",
    author: "Sachin Srivastava",
    genres: ["classic", "psychology", "epic"],
    hasMovieAdaptation: false,
    pages: 555,
    translations: {
        spanish: "WTY",
        chinese: "沙丘",
        french: "WTY",
    },
    reviews: {
        goodreads: {
            rating: 5.25,
            ratingsCount: 55698454,
            reviewsCount: 98756,
        },
        librarything: {
            rating: 5.18,
            ratingsCount: 9870,
            reviewsCount: 986,
        },
    },
}
// Add Book Object in an Array

const bookAfterAdd = [...data, newBook]

// console.log(bookAfterAdd);

// Delete Book Object in an Array

const bookAfterDelete = bookAfterAdd.filter((book) => book.id !== 11);
// console.log(bookAfterDelete);

// Update book object in the Array

const bookAfterUpdate = bookAfterDelete
    .map((book) => book.id == 1 ? { ...book, author: 'JRD TATA' } : book)

console.log(bookAfterUpdate);