import { Injectable } from '@angular/core'
import { LoggerService } from './logger.service'

@Injectable({
  providedIn: 'root',
})
export class ProdLoggerService extends LoggerService {
  // eslint-disable-next-line class-methods-use-this
  logMessage(message: string) {
    console.log(`[PROD]: App is running in the development mode for user ${message}`)
  }
}
