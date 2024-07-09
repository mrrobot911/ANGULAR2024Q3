import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { FormsModule } from '@angular/forms'
import { HeaderComponent } from './components/header/header.component'
import { ButtonComponent } from '../shared/components/button/button.component'

@NgModule({
  declarations: [HeaderComponent],
  imports: [CommonModule, ButtonComponent, MatFormFieldModule, MatInputModule, FormsModule],
  exports: [HeaderComponent],
})
export class CoreModule {}
