import { ApplicationRef, ComponentFactoryResolver, ComponentRef, Directive, ElementRef, EmbeddedViewRef, HostListener, Injector, Input, OnDestroy } from '@angular/core';
import { TooltipComponent } from '../../../components/tooltip/tooltip.component';

@Directive({
  selector: '[tooltip]',
  standalone: true
})
export class TooltipDirective implements OnDestroy {

  @Input() tooltip='';
  private componentRef: ComponentRef<any> | null = null;

  constructor(
    private elementRef: ElementRef,
    private appRef: ApplicationRef,
    private componentFactoryResolver: ComponentFactoryResolver,
    private injector: Injector) {

     }
     

      // Исчезновение
      @HostListener('mouseleave')
      omMouseLeave():void{
        this.destroy();
      }

      ngOnDestroy():void
      {
        this.destroy();
      }

      destroy():void{
        if(this.componentRef !==null){
          this.appRef.detachView(this.componentRef.hostView);
          this.componentRef.destroy();
          this.componentRef = null;
        }
      }

     // Появление по наведению
     @HostListener('mouseenter')
     onMouseEnter():void{
      if(this.componentRef === null){
        const componentRef =
          this.componentFactoryResolver.resolveComponentFactory(
             TooltipComponent);
        this.componentRef = componentRef.create(this.injector);
        this.appRef.attachView(this.componentRef.hostView);
        const domElem =
          (this.componentRef.hostView as EmbeddedViewRef<any>)
            .rootNodes[0] as HTMLLIElement;
        document.body.appendChild(domElem);
        this.setTooltipComponentProperty();
      }
     }

     private setTooltipComponentProperty(){
      if(this.componentRef !== null){
        this.componentRef.instance.tooltip = this.tooltip;
        const {left, right, bottom} =
          this.elementRef.nativeElement.getBoundingClientRect();
        this.componentRef.instance.left =(right - left) / 2 + left;
        this.componentRef.instance.top = bottom;
      }
     }
}
