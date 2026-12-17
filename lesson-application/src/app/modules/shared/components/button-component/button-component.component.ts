import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-button-component',
  templateUrl: './button-component.component.html',
  styleUrls: ['./button-component.component.scss']
})
export class ButtonComponent {
  // Флаг «кнопка отключена»
  @Input() Disable_active!: boolean;

  // Текст всплывающей подсказки
  @Input() Some_expnation: string ='Some expnation'; 
}
