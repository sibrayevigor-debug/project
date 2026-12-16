import { Component, EventEmitter, Output } from '@angular/core';

// Интерфейс новой задачи, которую эмитит форма
export interface Item {
  name: string;
  description:string;  
}

@Component({
  selector: 'app-todo-create-item',
  templateUrl: './todo-create-item.component.html',
  styleUrls: ['./todo-create-item.component.scss']
})
export class TodoCreateItemComponent {
  
  // Событие «новая задача создана» — ловит родитель
  @Output() ITEM = new EventEmitter<Item>();

  newName ='';             // название задачи
  newDescription=' ';      // описание задачи


  tooltip =$localize`:@@tooltipAddTodo:Add todo`;     // текст тултипа на кнопке

  // Отправляет данные формы родителю
  onBroadcast(newName: string, newDescription: string): void{
    const newItem: Item =
    {
       name: this.newName,
       description: this.newDescription 
    };

    this.ITEM.emit(newItem);
  }

}
