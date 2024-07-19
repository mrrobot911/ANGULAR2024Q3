import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FilterByKeyPipe } from './pipes/filter-by-key.pipe'

@NgModule({
  declarations: [FilterByKeyPipe],
  imports: [CommonModule],
  exports: [FilterByKeyPipe],
})
export class SharedModule {}
