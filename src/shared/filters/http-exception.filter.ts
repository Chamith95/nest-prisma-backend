import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
  BadRequestException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ErrorResponseDto } from '../dtos/api-response.dto';
import { ApiException } from '../exceptions/api-exception';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: number;
    let message: string;
    let errorCode: string | undefined;
    let details: any;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      // Handle custom ApiException
      if (exception instanceof ApiException) {
        if (
          typeof exceptionResponse === 'object' &&
          exceptionResponse !== null
        ) {
          const responseObj = exceptionResponse as any;
          message = responseObj.message || exception.message;
          errorCode = responseObj.errorCode;
          details = responseObj.details;
        } else {
          message = exception.message;
        }
      }
      // Handle BadRequestException (validation errors)
      else if (exception instanceof BadRequestException) {
        message = 'Validation failed';
        errorCode = 'VALIDATION_ERROR';
        if (
          typeof exceptionResponse === 'object' &&
          exceptionResponse !== null
        ) {
          const responseObj = exceptionResponse as any;
          details = responseObj.message;
        } else {
          details = exception.message;
        }
      }
      // Handle other HttpExceptions
      else {
        if (
          typeof exceptionResponse === 'object' &&
          exceptionResponse !== null
        ) {
          const responseObj = exceptionResponse as any;
          message = responseObj.message || exception.message;
          errorCode = responseObj.errorCode;
          details = responseObj.details;
        } else {
          message =
            typeof exceptionResponse === 'string'
              ? exceptionResponse
              : exception.message;
        }
      }
    }
    // Handle non-HttpException errors
    else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
      errorCode = 'INTERNAL_ERROR';
      details =
        exception instanceof Error ? exception.message : 'Unknown error';

      // Log the actual error for debugging
      this.logger.error('Unexpected error:', exception);
    }

    const errorResponse: ErrorResponseDto = {
      data: null,
      meta: {
        timestamp: new Date().toISOString(),
        processingTime: Date.now() - (request as any).startTime,
      },
      success: false,
      message,
      errorCode,
      details,
    };

    // Log the error
    this.logger.error(
      `${request.method} ${request.url} - ${status} - ${message}`,
      exception instanceof Error ? exception.stack : undefined,
    );

    response.status(status).json(errorResponse);
  }
}
