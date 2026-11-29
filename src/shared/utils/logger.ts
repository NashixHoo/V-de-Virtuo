/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

interface LogEntry {
  level: LogLevel;
  message: string;
  context?: string;
  timestamp: string;
  data?: Record<string, unknown>;
}

class Logger {
  private sanitizeData(data?: Record<string, unknown>): Record<string, unknown> | undefined {
    if (!data) return undefined;
    const sanitized: Record<string, unknown> = {};
    const sensitiveKeys = ['password', 'token', 'secret', 'key', 'authorization', 'credential'];

    for (const [key, value] of Object.entries(data)) {
      if (sensitiveKeys.some(sk => key.toLowerCase().includes(sk))) {
        sanitized[key] = '[REDACTED]';
      } else if (value && typeof value === 'object') {
        sanitized[key] = this.sanitizeData(value as Record<string, unknown>);
      } else {
        sanitized[key] = value;
      }
    }
    return sanitized;
  }

  private write(level: LogLevel, message: string, context?: string, data?: Record<string, unknown>) {
    const entry: LogEntry = {
      level,
      message,
      context,
      timestamp: new Date().toISOString(),
      data: this.sanitizeData(data),
    };

    const formatted = `[${entry.timestamp}] [${entry.level}] ${entry.context ? `[${entry.context}]` : ''} ${entry.message}`;

    if (level === LogLevel.ERROR) {
      console.error(formatted, entry.data || '');
    } else if (level === LogLevel.WARN) {
      console.warn(formatted, entry.data || '');
    } else {
      console.log(formatted, entry.data || '');
    }
  }

  public debug(message: string, context?: string, data?: Record<string, unknown>) {
    this.write(LogLevel.DEBUG, message, context, data);
  }

  public info(message: string, context?: string, data?: Record<string, unknown>) {
    this.write(LogLevel.INFO, message, context, data);
  }

  public warn(message: string, context?: string, data?: Record<string, unknown>) {
    this.write(LogLevel.WARN, message, context, data);
  }

  public error(message: string, context?: string, data?: Record<string, unknown>) {
    this.write(LogLevel.ERROR, message, context, data);
  }
}

export const logger = new Logger();
