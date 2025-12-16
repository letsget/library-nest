import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { v4 as uuidv4 } from 'uuid';

export type Book = {
  id: string,
  title: string,
  description: string;
  authors: string,
  favorite: boolean
}

export const library: Book[] = [
  {
    id: "1",
    title: "To Kill a Mockingbird",
    description:
        "A novel about the serious issues of rape and racial inequality.",
    authors: "Harper Lee",
    favorite: true,

  },
  {
    id: "2",
    title: "1984",
    description:
        "A dystopian novel that delves into the dangers of totalitarianism.",
    authors: "George Orwell",
    favorite: true,
  },
  {
    id: "3",
    title: "The Great Gatsby",
    description: "A critique of the American Dream set in the Jazz Age.",
    authors: "F. Scott Fitzgerald",
    favorite: true,
  },
  {
    id: "4",
    title: "Pride and Prejudice",
    description:
        "A romantic novel that also critiques the British landed gentry.",
    authors: "Jane Austen",
    favorite: true,
  },
  {
    id: "5",
    title: "The Catcher in the Rye",
    description:
        "A novel that explores themes of teenage angst and alienation.",
    authors: "J.D. Salinger",
    favorite: true,
  },
];

@Injectable()
export class BooksService {

  private books: Book[] = library;
  create(createBookDto: CreateBookDto) {
    const newBook = {
      id: uuidv4(),
      ...createBookDto,
    }

    this.books.push(newBook);
    return newBook;
  }

  findAll() {
    return this.books;
  }

  findOne(id: string) {
    const book = this.books.find(book => book.id === id);

    if (!book) {
      throw new NotFoundException(`Книга с id ${id} не найдена в библиотеке`)
    }

    return book;
  }

  remove(id: string) {
    const index = this.books.findIndex(book => book.id === id);

    if (index === -1) {
      return { message: 'Книга не найдена' };
    }

    const removedBook = this.books.splice(index, 1)[0];

    return {
      message: 'Книга удалена',
      book: removedBook,
    };
  }
}
