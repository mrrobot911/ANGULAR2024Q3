import { ChangeDetectorRef } from '@angular/core'
import { MonoTypeOperatorFunction, tap } from 'rxjs'

export function watch<T>(ref: ChangeDetectorRef): MonoTypeOperatorFunction<T> {
  return tap(() => ref.markForCheck())
}
