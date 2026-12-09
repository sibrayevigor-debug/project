import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
   private toasts: string[] =[];

   showToast(message: string, duration:number =5000){
    this.toasts.push(message);
    setTimeout(() => {
      this.remove(message);
   }, duration);
  }

  remove(toasts :string): void{
    this.toasts = this.toasts.filter(t=> t!== toasts);
  }

  getToast(): string[]{
    return this.toasts;
  }
}
