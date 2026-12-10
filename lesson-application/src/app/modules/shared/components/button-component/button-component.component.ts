import { Component, Input } from '@angular/core';
import { TooltipComponent } from 'src/app/components/tooltip/tooltip.component';
import { TooltipDirective } from 'src/app/modules/shared/directives/tooltip.directive';

@Component({
  selector: 'app-button-component',
  standalone: true,
   imports:[TooltipComponent,TooltipDirective],
  templateUrl: './button-component.component.html',
  styleUrls: ['./button-component.component.scss']
})
export class ButtonComponent {
  @Input() title!: string;
  @Input() Disable_active!: boolean;
  @Input() Some_expnation: string ='Some expnation';
}
