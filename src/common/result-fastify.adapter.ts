import { HttpStatus } from '@nestjs/common';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { Failure, Success } from './result.js';

export class ResultFastifyAdapter extends FastifyAdapter {
  override reply(
    response: Parameters<FastifyAdapter['reply']>[0],
    body: unknown,
    status = response.statusCode,
  ) {
    if (body instanceof Failure) {
      const { code, message } = body.error;
      const errorStatus = HttpStatus[code];
      return super.reply(
        response,
        { message, status: errorStatus },
        errorStatus,
      );
    }

    if (body instanceof Success) {
      return super.reply(
        response,
        {
          message: 'ok',
          status,
          data: body.value,
          pagination: body.pagination,
        },
        status,
      );
    }

    // Nest también responde por esta vía cuando falla un pipe o no existe la ruta.
    if (status >= 400) {
      const message =
        typeof body === 'object' && body && 'message' in body
          ? body.message
          : body;
      return super.reply(
        response,
        {
          message:
            status >= 500
              ? 'Error interno del servidor'
              : Array.isArray(message)
                ? message.join('. ')
                : message,
          status,
        },
        status,
      );
    }

    return super.reply(response, body, status);
  }
}
