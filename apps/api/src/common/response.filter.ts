import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiResponse, ResponseError } from './response';

const extractErrorMessage = (
  exception: unknown,
  exceptionResponse: string | object | null,
): string => {
  if (typeof exceptionResponse === 'string') {
    return exceptionResponse;
  }

  if (
    exceptionResponse &&
    typeof exceptionResponse === 'object' &&
    'message' in exceptionResponse
  ) {
    const message = (exceptionResponse as { message?: string | string[] })
      .message;
    if (Array.isArray(message)) {
      return message.join(', ');
    }
    if (message) {
      return message;
    }
  }

  if (exception instanceof Error) {
    return exception.message;
  }

  return 'Unexpected error';
};

@Catch()
export class ResponseExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const exceptionResponse =
      exception instanceof HttpException ? exception.getResponse() : null;
    const error: ResponseError = {
      message: extractErrorMessage(exception, exceptionResponse),
      code: status.toString(),
      details: exceptionResponse ?? null,
    };
    const body: ApiResponse<null> = {
      data: null,
      meta: null,
      error,
    };

    response.status(status).json(body);
  }
}
