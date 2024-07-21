import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { ButtonComponent } from '@shared/components/button/button.component'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { ReactiveFormsModule } from '@angular/forms'
import { MatCardModule } from '@angular/material/card'
import { AuthPageComponent } from './pages/auth-page/auth-page.component'
import { AuthRoutingModule } from './auth-routing.module'

@NgModule({
  declarations: [AuthPageComponent],
  imports: [
    CommonModule,
    ButtonComponent,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatCardModule,
    AuthRoutingModule,
  ],
})
export class AuthModule {}
