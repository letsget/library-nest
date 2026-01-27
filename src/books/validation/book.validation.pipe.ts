import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import joi from 'joi';
import { CreateBookDto } from '../dto/create-book.dto';

@Injectable()
export class JoiValidationPipe implements PipeTransform {
  constructor(private schema: joi.ObjectSchema) {}

  transform(value: CreateBookDto) {
    const { error } = this.schema.validate(value);
    if (error) {
      throw new BadRequestException('Validation failed');
    }
    return value;
  }
}
