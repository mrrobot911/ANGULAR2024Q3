import { HttpInterceptorFn } from '@angular/common/http'
import { environment } from '../../../environments/environment.prod'

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const updatedRequest = req.clone({
    setParams: { key: environment.API_KEY },
    url: `${environment.BASE_URL}/${req.url}`,
  })

  return next(updatedRequest)
}
