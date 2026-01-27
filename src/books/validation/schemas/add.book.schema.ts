import * as Joi from 'joi';

interface AddBookDto {
  title: string;
  description: string;
  authors: string;
  favorite: boolean;
}

export const addBookSchema = Joi.object<AddBookDto>().keys({
  title: Joi.string().min(2).required(),
  description: Joi.string().min(2).required(),
  authors: Joi.string().min(3).required(),
  favorite: Joi.boolean().required(),
});
