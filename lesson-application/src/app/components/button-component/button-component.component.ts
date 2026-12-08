import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-component',
  standalone: true,
  templateUrl: './button-component.component.html',
  styleUrls: ['./button-component.component.scss']
})
export class ButtonComponent {
  @Input() title!: string;
  @Input() Disable_active!: boolean;
}
