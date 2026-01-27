import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { v4 as uuidv4 } from 'uuid';

export type Book = {
  id: string;
  title: string;
  description: string;
  authors: string;
  favorite: boolean;
};

export const library: Book[] = [
  {
    id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
    title: 'To Kill a Mockingbird',
    description:
      'A novel about the serious issues of rape and racial inequality.',
    authors: 'Harper Lee',
    favorite: true,
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    title: '1984',
    description:
      'A dystopian novel that delves into the dangers of totalitarianism.',
    authors: 'George Orwell',
    favorite: true,
  },
  {
    id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
    title: 'The Great Gatsby',
    description: 'A critique of the American Dream set in the Jazz Age.',
    authors: 'F. Scott Fitzgerald',
    favorite: true,
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
    title: 'Pride and Prejudice',
    description:
      'A romantic novel that also critiques the British landed gentry.',
    authors: 'Jane Austen',
    favorite: true,
  },
  {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    title: 'The Catcher in the Rye',
    description:
      'A novel that explores themes of teenage angst and alienation.',
    authors: 'J.D. Salinger',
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
    };

    this.books.push(newBook);
    return newBook;
  }

  findAll() {
    return this.books;
  }

  findOne(id: string) {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      throw new NotFoundException(`Книга с id ${id} не найдена в библиотеке`);
    }

    return book;
  }

  remove(id: string) {
    const index = this.books.findIndex((book) => book.id === id);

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
