import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast-service/toast-service.service';

@Component({
  selector: 'app-toasts-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toasts-component.component.html',
  styleUrls: ['./toasts-component.component.scss']
})
export class ToastsComponent {
   constructor(public toastService: ToastService) {}
}
