import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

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
  tooltip ='Add todo';     // текст тултипа на кнопке

<<<<<<< HEAD
  // Отправляет данные формы родителю
  onBroadcast(newName: string, newDescription: string): void{
    const newItem: Item =
    {
       name: this.newName,
       description: this.newDescription 
=======
  todoForm = new FormGroup({
    newName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    newDescription: new FormControl('', {
      nonNullable: true
    })
  });

  
  onBroadcast(): void {
    if (this.todoForm.invalid) return;

    const { newName, newDescription } = this.todoForm.getRawValue();
    const trimmedName = newName.trim();
    if (!trimmedName) return;

    const newItem: Item = {
      name: trimmedName,
      description: newDescription.trim()
>>>>>>> Работа-с-формами-ДЗ
    };

    this.ITEM.emit(newItem);
    this.todoForm.reset();
  }
}
