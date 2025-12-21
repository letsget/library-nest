import { Injectable, NotFoundException } from '@nestjs/common';
import { BookDocument, Book } from './schemas/books.schema';
import {
  Model,
  Connection,
  QueryWithHelpers,
  HydratedDocument,
} from 'mongoose';
import { InjectModel, InjectConnection } from '@nestjs/mongoose';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(Book.name) private BookModel: Model<BookDocument>,
    @InjectConnection() private connection: Connection,
  ) {}

  public addBook(book: CreateBookDto): Promise<BookDocument> {
    const newBook = new this.BookModel(book);

    return newBook.save();
  }

  public findAll(): Promise<BookDocument[]> {
    return this.BookModel.find().exec();
  }

  public async findById(id: string): Promise<BookDocument> {
    const book = await this.BookModel.findById(id).exec();

    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }

    return book;
  }

  public updateBook(
    id: string,
    book: UpdateBookDto,
  ): QueryWithHelpers<
    HydratedDocument<BookDocument, object, object> | null,
    HydratedDocument<BookDocument, object, object>,
    object,
    BookDocument
  > {
    return this.BookModel.findOneAndUpdate({ _id: id }, book);
  }

  public deleteBook(
    id: string,
  ): QueryWithHelpers<
    HydratedDocument<BookDocument, object, object> | null,
    HydratedDocument<BookDocument, object, object>,
    object,
    BookDocument
  > {
    return this.BookModel.findOneAndDelete({ _id: id });
  }
}
