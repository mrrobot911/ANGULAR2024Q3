import { ChangeDetectionStrategy, Component } from '@angular/core'
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms'
import { ButtonType } from '@shared/enums/buttonType'

@Component({
  selector: 'youtube-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminComponent {
  form: FormGroup

  buttonType = ButtonType

  constructor(private builder: FormBuilder) {
    this.form = this.builder.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      description: ['', [Validators.maxLength(255)]],
      image: ['', [Validators.required]],
      video: ['', [Validators.required]],
      creationDate: ['', [Validators.required, this.futureDateValidator]],
      tags: this.builder.array([this.createTag()]),
    })
  }

  createTag(): FormGroup {
    return this.builder.group({
      tag: ['', Validators.required],
    })
  }

  addTag(): void {
    if (this.tags.length < 5) {
      this.tags.push(this.createTag())
    }
  }

  resetForm(): void {
    this.form.reset()
    this.tags.clear()
    this.addTag()
  }

  onSubmit(): void {
    if (this.form.valid) {
      console.log('Form Submitted', this.form.value)
    }
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName)
    return control ? control.touched && control.invalid : false
  }

  isInvalidTag(index: number): boolean {
    const control = this.tags.at(index).get('tag')
    return control ? control.touched && control.invalid : false
  }

  get tags(): FormArray {
    return this.form.get('tags') as FormArray
  }

  // eslint-disable-next-line class-methods-use-this
  futureDateValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const date = new Date(control.value)
    if (date > new Date()) {
      return { futureDate: true }
    }
    return null
  }
}
