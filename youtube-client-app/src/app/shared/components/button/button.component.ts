import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, Input, Inject } from '@angular/core'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { ButtonType } from '@shared/enums/button-type.enum'
import { ICONS_MAP } from '@core/tokens'
import { IconsMap } from '@shared/models/icons.model'

@Component({
  selector: 'youtube-button',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  constructor(@Inject(ICONS_MAP) public iconsMap: IconsMap) {}

  btnType = ButtonType

  @Input() buttonType: ButtonType = this.btnType.flat

  @Input() buttonClass!: string

  @Input() icon!: keyof typeof this.iconsMap

  @Input() size!: number

  @Input() color!: string

  @Input() type!: string

  @Input() isDisabled: boolean = false
}
