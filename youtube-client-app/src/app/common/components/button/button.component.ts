import { CommonModule } from '@angular/common'
import { Component, Input } from '@angular/core'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { ButtonType } from '../../enums/buttonType'

@Component({
  selector: 'youtube-button',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  buttonType = ButtonType

  @Input() type: keyof typeof ButtonType = this.buttonType.flat

  @Input() buttonClass!: string

  @Input() content: string = ''
}
