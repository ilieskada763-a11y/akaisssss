import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuditMiddleware implements NestMiddleware {
  constructor(private prisma: PrismaService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const shouldLog = ['POST', 'PATCH', 'DELETE'].includes(req.method);
    if (shouldLog) {
      const data = {
        userId: (req as any).user?.userId || undefined,
        action: req.method,
        resource: req.originalUrl,
        ipAddress: req.ip || req.headers['x-forwarded-for'] || 'unknown',
        details: {
          body: req.body,
          query: req.query,
          params: req.params
        }
      };

      await this.prisma.auditLog.create({ data });
    }

    next();
  }
}
