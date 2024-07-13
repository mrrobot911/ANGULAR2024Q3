import { Injectable } from '@angular/core'
import { LoggerService } from './logger.service'

@Injectable({
  providedIn: 'root',
})
export class DevLoggerService extends LoggerService {
  // eslint-disable-next-line class-methods-use-this
  logMessage(message: string) {
    console.log(`[DEV]: App is running in the development mode for user ${message}`)
  }
}
