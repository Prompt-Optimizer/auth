import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { FastifyReply } from 'fastify';

import { DomainException } from '@app/common/exceptions/domain.exception';
import { defaultExceptionInfo, exceptionsMap } from '@app/common/filters/exceptions.map';

@Catch(DomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const reply = ctx.getResponse<FastifyReply>();

    const mapped = exceptionsMap.get(exception.constructor) ?? defaultExceptionInfo;

    reply.status(mapped.status).send({
      message: exception.message,
      statusCode: mapped.status,
      timestamp: new Date().toTimeString(),
    });
  }
}
