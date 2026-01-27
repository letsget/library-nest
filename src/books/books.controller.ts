import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseInterceptors,
  UsePipes,
  UseFilters,
  HttpException,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { BookInterceptor } from './book.interceptor';
import { CustomParseUUIDPipe } from './book.uuid.validation.pipe';
import { JoiValidationPipe } from './validation/book.validation.pipe';
import { addBookSchema } from './validation/schemas/add.book.schema';
import { HttpExceptionFilter } from './filters/http.exception.filter';

@UseInterceptors(BookInterceptor)
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @UsePipes(new JoiValidationPipe(addBookSchema))
  @Post()
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Get()
  findAll() {
    if (Math.random() > 0.75) {
      throw new Error('some test error');
    }
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', new CustomParseUUIDPipe()) id: string) {
    return this.booksService.findOne(id);
  }

  @Delete(':id')
  @UseFilters(HttpExceptionFilter)
  remove(@Param('id') id: string) {
    if (id === 'test') {
      console.log('got into fucking if');
      throw new HttpException('test http exception error', 400);
    }

    return this.booksService.remove(id);
  }
}
