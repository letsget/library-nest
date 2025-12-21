import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Delete,
  Put,
} from '@nestjs/common';
import type { QueryWithHelpers, HydratedDocument } from 'mongoose';
import { BooksService } from './books.service';
import type { CreateBookDto } from './dto/create-book.dto';
import type { UpdateBookDto } from './dto/update-book.dto';
import { BookDocument } from './schemas/books.schema';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  addBook(@Body() body: CreateBookDto): Promise<BookDocument> {
    return this.booksService.addBook(body);
  }

  @Put(':id')
  updateBook(
    @Param() { id }: { id: string },
    @Body() body: UpdateBookDto,
  ): QueryWithHelpers<
    HydratedDocument<BookDocument, {}, {}> | null,
    HydratedDocument<BookDocument, {}, {}>,
    {},
    BookDocument
  > {
    return this.booksService.updateBook(id, body);
  }

  @Get()
  findAll() {
    return this.booksService.findAll();
  }

  @Get(':id')
  findBookById(@Param('id') id: string) {
    return this.booksService.findById(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.booksService.deleteBook(id);
  }
}
