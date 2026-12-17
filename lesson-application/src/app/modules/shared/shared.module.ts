import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './components/button-component/button-component.component'
import { TooltipComponent } from 'src/app/components/tooltip/tooltip.component';
import { TooltipDirective } from 'src/app/modules/shared/directives/tooltip.directive';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ButtonComponent,
    TooltipComponent,
    TooltipDirective
  ],
  exports: [
    ButtonComponent,
    TooltipComponent,
    TooltipDirective
  ]
})
export class SharedModule { }
