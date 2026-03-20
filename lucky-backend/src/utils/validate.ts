import Joi from 'joi';
import { APIException } from 'src/exceptions';

const options = {
  allowUnknown: true,
};
export const validate = (data: any, schema: any) => {
  const { error, value } = Joi.object(schema).validate(data, options);
  if (error) {
    throw new APIException(error.message);
  }
  return value;
};

/**
 * 判断值是否为空
 * @param value 任意值
 * @returns 如果为 undefined、null、空字符串，返回 true，否则返回 false
 */
export const isEmptyValue = (value: unknown): boolean => {
  return value === undefined || value === null || value === '';
};
