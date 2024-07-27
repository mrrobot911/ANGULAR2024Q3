import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { ButtonType } from '@shared/enums/button-type.enum'

@Component({
  selector: 'youtube-button',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  btnType = ButtonType

  @Input() buttonType: ButtonType = this.btnType.flat

  @Input() buttonClass!: string

  @Input() icon!: string

  @Input() size!: string
}
