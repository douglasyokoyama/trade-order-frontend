import { HttpContext, HttpContextToken, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

export const API_TARGET = new HttpContextToken<keyof typeof environment.apis>(() => 'default');

export function withApi(target: keyof typeof environment.apis): HttpContext {
  return new HttpContext().set(API_TARGET, target);
}

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  let apiReq = req;
  const target = req.context.get(API_TARGET);

  const tokens: Record<string, string | null> = {
    trade_orders: localStorage.getItem('trade_token'),
    trade_orders_key: environment.apis.trade_orders_key,
  };

  const token = tokens[target];
  const headers: Record<string, string> = {};

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  apiReq = req.clone({
    url: req.url.startsWith('http') ? req.url : `${environment.apis[target]}/${req.url.replace(/^\//, '')}`,
    setHeaders: headers
  });

  return next(apiReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Handle Unauthorized (e.g., redirect to login or clear local storage)
        console.error('Unauthorized access - redirecting to login');
      } else if (error.status >= 500) {
        // Handle Server errors (e.g., show a global toast message)
        console.error('Server error occurred:', error.message);
      }
      return throwError(() => error);
    })
  );
};
