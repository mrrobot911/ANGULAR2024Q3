import { ChangeDetectionStrategy, Component } from '@angular/core'
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms'
import { Router } from '@angular/router'
import { Store } from '@ngrx/store'
import { videoActions } from '@redux/actions/youtube.actions'
import { VideoState } from '@redux/state.model'
import { ButtonType } from '@shared/enums/button-type.enum'
import { futureDateValidator } from '@youtube/helpers/date-validator'

@Component({
  selector: 'youtube-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminComponent {
  form: FormGroup

  buttonType = ButtonType

  constructor(
    private builder: FormBuilder,
    // eslint-disable-next-line @ngrx/no-typed-global-store
    private readonly store: Store<{ videoState: VideoState }>,
    private router: Router,
  ) {
    this.form = this.builder.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      description: ['', [Validators.maxLength(255)]],
      image: ['', [Validators.required]],
      video: ['', [Validators.required]],
      creationDate: ['', [Validators.required, futureDateValidator()]],
      tags: this.builder.array([this.createTag()]),
    })
  }

  resetForm(): void {
    this.form.reset()
    this.tags.clear()
    this.addTag()
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.store.dispatch(
        videoActions.addCustomVideo({
          video: {
            id: new Date().toString(),
            snippet: {
              title: this.form.get('title')?.value,
              description: this.form.get('description')?.value,
              thumbnails: {
                medium: this.form.get('image')?.value,
                maxres: this.form.get('image')?.value,
              },
              tags: this.form.get('tags')?.value,
              publishedAt: this.form.get('creationDate')?.value,
            },
          },
        }),
      )
    }
    this.router.navigate(['youtube'])
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName)
    return control ? control.touched && control.invalid : false
  }

  isInvalidTag(index: number): boolean {
    const control = this.tags.at(index).get('tag')
    return control ? control.touched && control.invalid : false
  }

  addTag(): void {
    if (this.tags.length < 5) {
      this.tags.push(this.createTag())
    }
  }

  get tags(): FormArray {
    return this.form.get('tags') as FormArray
  }

  private createTag(): FormGroup {
    return this.builder.group({
      tag: ['', Validators.required],
    })
  }
}
