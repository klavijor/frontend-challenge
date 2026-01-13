import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'lib-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  // Valores permitidos para variant
  @Input() variant: 'primary' | 'secondary' | 'ghost' = 'primary';

  // Estados del botón
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;

  // Tipo de botón HTML
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
}
