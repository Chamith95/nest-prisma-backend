import { ApiProperty } from '@nestjs/swagger';

export class MetaDto {
  @ApiProperty({ description: 'Total number of items' })
  total?: number;

  @ApiProperty({ description: 'Current page number' })
  page?: number;

  @ApiProperty({ description: 'Number of items per page' })
  limit?: number;

  @ApiProperty({ description: 'Total number of pages' })
  totalPages?: number;

  @ApiProperty({ description: 'Whether there is a next page' })
  hasNext?: boolean;

  @ApiProperty({ description: 'Whether there is a previous page' })
  hasPrev?: boolean;

  @ApiProperty({ description: 'Timestamp of the response' })
  timestamp: string;

  @ApiProperty({ description: 'Request processing time in ms' })
  processingTime?: number;
}

export class ApiResponseDto<T> {
  @ApiProperty({ description: 'Response data', type: 'string' })
  data: T;

  @ApiProperty({ description: 'Response metadata', type: () => MetaDto })
  meta: MetaDto;

  @ApiProperty({ description: 'Success status' })
  success: boolean;

  @ApiProperty({ description: 'Response message' })
  message: string;
}

export class PaginatedResponseDto<T> {
  @ApiProperty({ description: 'Array of items', type: 'array' })
  data: T[];

  @ApiProperty({ description: 'Pagination metadata', type: () => MetaDto })
  meta: MetaDto;

  @ApiProperty({ description: 'Success status' })
  success: boolean;

  @ApiProperty({ description: 'Response message' })
  message: string;
}

export class ErrorResponseDto {
  @ApiProperty({ description: 'Error data (usually null)', type: 'string' })
  data: null;

  @ApiProperty({ description: 'Error metadata', type: () => MetaDto })
  meta: MetaDto;

  @ApiProperty({ description: 'Success status (always false for errors)' })
  success: boolean;

  @ApiProperty({ description: 'Error message' })
  message: string;

  @ApiProperty({ description: 'Error code' })
  errorCode?: string;

  @ApiProperty({ description: 'Additional error details' })
  details?: any;
}
