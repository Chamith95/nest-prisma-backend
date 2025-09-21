import {
  MetaDto,
  ApiResponseDto,
  PaginatedResponseDto,
} from '@/shared/dtos/api-response.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ResponseService {
  createResponse<T>(
    data: T,
    message: string = 'Success',
    meta: Partial<MetaDto> = {},
  ): ApiResponseDto<T> {
    return {
      data,
      meta: {
        timestamp: new Date().toISOString(),
        ...meta,
      },
      success: true,
      message,
    };
  }

  createPaginatedResponse<T>(
    data: T[],
    total: number,
    page: number = 1,
    limit: number = 10,
    message: string = 'Success',
  ): PaginatedResponseDto<T> {
    const totalPages = Math.ceil(total / limit);
    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
        timestamp: new Date().toISOString(),
      },
      success: true,
      message,
    };
  }

  createErrorResponse(
    message: string = 'Error',
    meta: Partial<MetaDto> = {},
  ): ApiResponseDto<null> {
    return {
      data: null,
      meta: {
        timestamp: new Date().toISOString(),
        ...meta,
      },
      success: false,
      message,
    };
  }
}
