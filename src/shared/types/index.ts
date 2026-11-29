/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

export function ok<T>(data: T): Result<T, never> {
  return { success: true, data };
}

export function err<E>(error: E): Result<never, E> {
  return { success: false, error };
}

export type DomainId = string & { readonly __brand: unique symbol };

export interface BaseEntity {
  readonly id: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export type PlatformType = 'web' | 'android' | 'ios' | 'pwa';
