import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './components/button-component/button-component.component';
import { TooltipComponent } from './components/tooltip/tooltip.component';
import { TooltipDirective } from './directives/tooltip.directive';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';




@NgModule({
  declarations: [
    LoadingSpinnerComponent,
    ButtonComponent,
    TooltipComponent,
    TooltipDirective
  ],
  imports: [
    CommonModule,
    
  ],
  exports: [
    ButtonComponent,
    TooltipComponent,
    TooltipDirective,
    LoadingSpinnerComponent
  ]
})
export class SharedModule { }
