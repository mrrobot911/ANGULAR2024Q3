import { Injectable } from '@angular/core'
import { LoggerService } from './logger.service'

@Injectable({
  providedIn: 'root',
})
export class ProdLoggerService extends LoggerService {
  logMessage(message: string) {
    console.log(`[PROD]: App is running in the development mode for user ${message}`)
  }
}
