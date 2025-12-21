import * as Joi from 'joi';

export const validationSchema = Joi.object({
  PORT: Joi.number().port().required(),
  NODE_ENV: Joi.string().default('development'),
  MONGO_URI: Joi.string().required(),
});
