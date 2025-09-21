import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request } from 'express';
import { ApiResponseDto } from '../dtos/api-response.dto';

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponseDto<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponseDto<T>> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const startTime = Date.now();

    // Store start time for processing time calculation
    (request as any).startTime = startTime;

    return next.handle().pipe(
      map((data: ApiResponseDto<T>) => {
        const processingTime = Date.now() - startTime;

        return {
          ...data,
          meta: {
            ...data.meta,
            processingTime,
          },
        };
      }),
    );
  }
}
