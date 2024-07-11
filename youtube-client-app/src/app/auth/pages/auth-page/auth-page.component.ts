import { Component } from '@angular/core'
import { FormBuilder, FormGroup, Validators } from '@angular/forms'
import { Router } from '@angular/router'
import { AuthService } from '@auth/service/auth.service'
import { ButtonType } from '@shared/enums/buttonType'

@Component({
  selector: 'youtube-auth-page',
  templateUrl: './auth-page.component.html',
  styleUrl: './auth-page.component.scss',
})
export class AuthPageComponent {
  form: FormGroup

  buttonType = ButtonType

  constructor(
    private builder: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {
    this.form = this.builder.group({
      login: ['', Validators.required],
      password: ['', Validators.required],
    })
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.auth.logIn(this.form.value)
      this.router.navigate(['youtube/search'])
    }
  }
}
