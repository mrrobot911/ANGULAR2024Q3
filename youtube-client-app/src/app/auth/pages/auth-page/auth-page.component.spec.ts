import { ComponentFixture, TestBed } from '@angular/core/testing'
import { NO_ERRORS_SCHEMA } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, FormsModule } from '@angular/forms'
import { Router } from '@angular/router'
import { By } from '@angular/platform-browser'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatCardModule } from '@angular/material/card'
import { AuthService } from '@auth/service/auth.service'
import { NoopAnimationsModule } from '@angular/platform-browser/animations'
import { BehaviorSubject } from 'rxjs'
import { AuthPageComponent } from './auth-page.component'

const mockAuthService = {
  logIn: jest.fn(),
  userName$: new BehaviorSubject<string>('test@example.com').asObservable(),
  userNameSubject: new BehaviorSubject<string>('test@example.com'),
  logOut: jest.fn(),
  get isLoggedIn() {
    return this.userNameSubject.value !== ''
  },
}

const mockRouter = {
  navigate: jest.fn(),
}

describe('AuthPageComponent', () => {
  let component: AuthPageComponent
  let fixture: ComponentFixture<AuthPageComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AuthPageComponent],
      imports: [
        ReactiveFormsModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatCardModule,
        NoopAnimationsModule,
      ],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        { provide: AuthService, useValue: mockAuthService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents()

    fixture = TestBed.createComponent(AuthPageComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create the component', () => {
    expect(component).toBeTruthy()
  })

  it('should have an invalid form when empty', () => {
    expect(component.form.valid).toBeFalsy()
  })

  it('should validate login and password fields', () => {
    const { login } = component
    const { password } = component

    login?.setValue('')
    password?.setValue('')
    expect(login?.hasError('required')).toBeTruthy()
    expect(password?.hasError('required')).toBeTruthy()

    login?.setValue('invalid-email')
    expect(login?.hasError('email')).toBeTruthy()

    password?.setValue('123')
    expect(password?.hasError('passwordStrength')).toBeTruthy()
  })

  it('should call authService.logIn and router.navigate on successful form submission', () => {
    const validLogin = 'test@example.com'
    const validPassword = 'ValidPassword123!'

    component.login?.setValue(validLogin)
    component.password?.setValue(validPassword)

    component.onSubmit()

    expect(component.form.valid).toBeTruthy()
    expect(mockAuthService.logIn).toHaveBeenCalledWith({ login: validLogin, password: validPassword })
    expect(mockRouter.navigate).toHaveBeenCalledWith(['youtube'])
  })

  it('should display validation errors when fields are touched and invalid', () => {
    const loginInput = fixture.debugElement.query(By.css('input[formControlName="login"]'))
    const passwordInput = fixture.debugElement.query(By.css('input[formControlName="password"]'))

    loginInput.triggerEventHandler('blur', null)
    passwordInput.triggerEventHandler('blur', null)

    fixture.detectChanges()

    const loginError = fixture.debugElement.query(By.css('.loginError'))?.nativeElement.textContent.trim()
    const passwordError = fixture.debugElement.query(By.css('.passwordError'))?.nativeElement.textContent.trim()

    expect(loginError).toContain('Please enter a login email')
    expect(passwordError).toContain('Please enter a password')
  })
})
