import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './components/button-component/button-component.component'
import { TooltipComponent } from 'src/app/modules/shared/components/tooltip/tooltip.component';
import { TooltipDirective } from 'src/app/modules/shared/directives/tooltip.directive';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';



@NgModule({
  declarations: [
    LoadingSpinnerComponent
  ],
  imports: [
    CommonModule,
    ButtonComponent,
    TooltipComponent,
    TooltipDirective,
    ButtonComponent,
    
  ],
  exports: [
    ButtonComponent,
    TooltipComponent,
    TooltipDirective,
    LoadingSpinnerComponent
  ]
})
export class SharedModule { }
