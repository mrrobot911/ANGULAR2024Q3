import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { provideHttpClient, withInterceptors } from '@angular/common/http'
import { CoreModule } from '@core/core.module'
import { LoggerService } from '@core/service/loggers/logger.service'
import { ProdLoggerService } from '@core/service/loggers/prod-logger.service'
import { apiInterceptor } from '@core/interseptors/api.interceptor'
import { DevLoggerService } from '@core/service/loggers/dev-logger.service'
import { StoreModule } from '@ngrx/store'
import { EffectsModule } from '@ngrx/effects'
import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { environment } from '../environments/environment.prod'

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, AppRoutingModule, CoreModule, StoreModule.forRoot({}, {}), EffectsModule.forRoot([])],
  providers: [
    provideAnimationsAsync(),
    provideHttpClient(),
    provideHttpClient(withInterceptors([apiInterceptor])),
    {
      provide: LoggerService,
      useClass: environment.production ? ProdLoggerService : DevLoggerService,
    },
  ],
  bootstrap: [AppComponent],
})
export default class AppModule {}
