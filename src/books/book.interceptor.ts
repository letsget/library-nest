import {
  CallHandler,
  Injectable,
  NestInterceptor,
  ExecutionContext,
  HttpException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

type TResponse = {
  status: string;
  data: any;
};

@Injectable()
export class BookInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('method interceptor executed!', {
      handler: context.getHandler().name,
      className: context.getClass().name,
    });
    return next.handle().pipe(
      map((data: any) => {
        return {
          status: 'success',
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          data: data,
        };
      }),
      catchError((error) => {
        // Получаем статус и сообщение об ошибке
        const status = error.status || 500;
        const message = error.message || 'Internal server error';

        // Создаем наш формат ошибки
        const errorResponse = {
          status: 'fail',
          message: message,
          error: error.name || 'Error',
          statusCode: status,
        };

        // Пробрасываем как HttpException
        return throwError(() => new HttpException(errorResponse, status));
      }),
    );
  }
}
