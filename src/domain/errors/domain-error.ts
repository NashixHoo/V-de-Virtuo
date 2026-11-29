/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  NETWORK_ERROR = 'NETWORK_ERROR',
  AUDIO_ENGINE_ERROR = 'AUDIO_ENGINE_ERROR',
}

export abstract class DomainError extends Error {
  public abstract readonly code: ErrorCode;
  public readonly timestamp: Date;

  constructor(message: string, public readonly details?: Record<string, unknown>) {
    super(message);
    this.name = this.constructor.name;
    this.timestamp = new Date();
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends DomainError {
  public readonly code = ErrorCode.VALIDATION_ERROR;
}

export class UnauthorizedError extends DomainError {
  public readonly code = ErrorCode.UNAUTHORIZED;
}

export class ForbiddenError extends DomainError {
  public readonly code = ErrorCode.FORBIDDEN;
}

export class NotFoundError extends DomainError {
  public readonly code = ErrorCode.NOT_FOUND;
}

export class InternalError extends DomainError {
  public readonly code = ErrorCode.INTERNAL_ERROR;
}
