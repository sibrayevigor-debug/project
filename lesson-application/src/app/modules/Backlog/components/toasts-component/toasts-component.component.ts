import { Component } from '@angular/core';
import { ToastService } from '../../../../services/toast-service/toast-service.service';

@Component({
  selector: 'app-toasts-component',
  templateUrl: './toasts-component.component.html',
  styleUrls: ['./toasts-component.component.scss']
})
export class ToastsComponent {
   // toastService публичный, т.к. используется в шаблоне
   constructor(public toastService: ToastService) {}
}
