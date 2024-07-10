import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { FormsModule } from '@angular/forms'
import { ButtonComponent } from '@shared/components/button/button.component'
import { RouterModule } from '@angular/router'
import { HeaderComponent } from './components/header/header.component'
import { Page404Component } from './pages/page-404/page-404.component'
import { MainPageComponent } from './pages/main-page/main-page.component'

@NgModule({
  declarations: [HeaderComponent, Page404Component, MainPageComponent],
  imports: [CommonModule, RouterModule, ButtonComponent, MatFormFieldModule, MatInputModule, FormsModule],
  exports: [MainPageComponent, Page404Component],
})
export class CoreModule {}
