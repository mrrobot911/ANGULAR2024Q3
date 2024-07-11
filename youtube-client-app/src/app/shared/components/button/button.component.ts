import { CommonModule } from '@angular/common'
import { Component, Input } from '@angular/core'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { ButtonType } from '@shared/enums/buttonType'

@Component({
  selector: 'youtube-button',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  btnType = ButtonType

  @Input() buttonType: keyof typeof ButtonType = this.btnType.flat

  @Input() buttonClass!: string

  @Input() icon!: string

  @Input() size!: string
}
