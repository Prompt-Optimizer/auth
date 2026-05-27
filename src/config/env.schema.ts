import * as Joi from 'joi';

export const validationSchema = Joi.object({
  PORT: Joi.number().port().required(),
  NODE_ENV: Joi.string().default('development'),
  MONGO_URI: Joi.string().required(),
  JWT_SECRET: Joi.string().required(),
  JWT_EXPIRES_ACCESS: Joi.number().required(),
  JWT_EXPIRES_REFRESH: Joi.number().required(),
  GOOGLE_CLIENT_ID: Joi.string().required(),

  // Shared RMQ (notification)
  RMQ_SHARED_URL: Joi.string().required(),
  RMQ_NOTIFICATION_EXCHANGE_NAME: Joi.string().required(),
  RMQ_NOTIFICATION_EXCHANGE_TYPE: Joi.string().valid('topic', 'direct', 'fanout', 'headers').default('topic'),
});
