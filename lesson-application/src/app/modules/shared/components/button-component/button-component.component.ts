import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-button-component',
  templateUrl: './button-component.component.html',
  styleUrls: ['./button-component.component.scss']
})
export class ButtonComponent {
  @Input() Disable_active!: boolean;
  @Input() Some_expnation: string ='Some expnation'; 
}
