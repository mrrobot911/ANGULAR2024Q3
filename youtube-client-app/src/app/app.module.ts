import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { provideHttpClient } from '@angular/common/http'
import { CoreModule } from '@core/core.module'
import { LoggerService } from '@core/service/loggers/logger.service'
import { ProdLoggerService } from '@core/service/loggers/prod-logger.service'
import { DevLoggerService } from '@core/service/loggers/dev-logger.service'
import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { environment } from '../environments/environment.prod'

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, AppRoutingModule, CoreModule],
  providers: [
    provideAnimationsAsync(),
    provideHttpClient(),
    {
      provide: LoggerService,
      useClass: environment.production ? ProdLoggerService : DevLoggerService,
    },
  ],
  bootstrap: [AppComponent],
})
export default class AppModule {}
