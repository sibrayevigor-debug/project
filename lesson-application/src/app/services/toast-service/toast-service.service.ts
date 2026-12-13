import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  // Хранилище текущих сообщений
   private toasts: string[] =[];

  // Показать уведомление; по умолчанию исчезает через 5 секунд
   showToast(message: string, duration:number =5000){
    this.toasts.push(message);
    setTimeout(() => {
      this.remove(message);
   }, duration);
  }

  // Удалить конкретное сообщение
  remove(toasts :string): void{
    this.toasts = this.toasts.filter(t=> t!== toasts);
  }

  // Получить текущий список сообщений (для отображения в шаблоне)
  getToast(): string[]{
    return this.toasts;
  }
}
