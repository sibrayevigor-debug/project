import { Component, Input } from '@angular/core';
import { TooltipDirective } from 'src/app/modules/shared/directives/tooltip.directive';

@Component({
  selector: 'app-button-component',
  standalone: true,
   imports:[TooltipDirective],
  templateUrl: './button-component.component.html',
  styleUrls: ['./button-component.component.scss']
})
export class ButtonComponent {
  @Input() Disable_active!: boolean;
  @Input() Some_expnation: string ='Some expnation'; 
}
