import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';

export const spinnerInterceptor: HttpInterceptorFn = (req, next) => {
  const _ngxspinnerService = inject(NgxSpinnerService)
  _ngxspinnerService.show()
  return next(req).pipe(finalize(()=> _ngxspinnerService.hide()))
};
