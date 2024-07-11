import { Component } from '@angular/core'
import { FormBuilder, FormGroup, Validators } from '@angular/forms'

@Component({
  selector: 'youtube-auth-page',
  templateUrl: './auth-page.component.html',
  styleUrl: './auth-page.component.scss',
})
export class AuthPageComponent {
  form: FormGroup

  constructor(private builder: FormBuilder) {
    this.form = this.builder.group({
      login: ['', Validators.required],
      password: ['', Validators.required],
    })
  }

  onSubmit(): void {
    if (this.form.valid) {
      console.log('Form submitted!', this.form.value)
    }
  }
}
