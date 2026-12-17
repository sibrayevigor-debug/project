import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
<<<<<<< HEAD:lesson-application/src/app/modules/Backlog/components/to-do-list-item-component/to-do-list-item-component.component.ts
import { Router } from '@angular/router'; 
import { Text } from '../../../../services/todo-service/todo-service.service';
=======
import { FormControl, Validators } from '@angular/forms';
import { Text } from '../../services/todo-service/todo-service.service';
>>>>>>> Маршрутизация-ДЗ:lesson-application/src/app/components/to-do-list-item-component/to-do-list-item-component.component.ts

@Component({
  selector: 'app-to-do-list-item-component',
  templateUrl: './to-do-list-item-component.component.html',
  styleUrls: ['./to-do-list-item-component.component.scss']
})
export class ToDoListItemComponent implements OnInit {
  // Задача, переданная от родителя (обязательный Input)
  @Input({ required: true }) item!: Text;

  // События, эмитимые в родительский компонент
  @Output() delete = new EventEmitter<number | string>();
  @Output() edit = new EventEmitter<{ editItem: string; id: number | string }>();
  @Output() status = new EventEmitter<{ statusItem: boolean; id: number | string }>();

  Edit_mode = false;
  statusItem = false;
  selectedItemI_show = false;

  Deleted_tooltip = 'Delete todo';
  Edit_tooltip = 'Save todo';

  editControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  });

  ngOnInit(): void {
    this.statusItem = this.item.status === 'Completed';
    this.editControl.setValue(this.item.name);
  }

  // Показ/скрытие описания по клику на элемент списка
  Add_selectedItemId(id: number | string, event: Event): void {
    event.stopPropagation();
    this.selectedItemI_show = !this.selectedItemI_show;
  }

  // Включение режима редактирования (по двойному клику по названию)
  startEdit(event: Event): void {
    event.stopPropagation();
    this.editControl.setValue(this.item.name);
    this.Edit_mode = true;
  }

  // Обработчик кнопки «Delete»
  onRemove(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.item.id);
  }

  // Отправка новых данных в родителя
  onEdit(event?: Event): void {
    event?.stopPropagation();
    const updatedText = this.editControl.value.trim();
    if (this.editControl.invalid || !updatedText) {
      return;
    }

    this.edit.emit({ editItem: updatedText, id: this.item.id });
    this.Edit_mode = false;
  }

  // Отправка нового статуса в родителя
  onStatus(): void {
    this.status.emit({ statusItem: this.statusItem, id: this.item.id });
  }

  // Геттер для удобного доступа к флагу загрузки элемента
  get isLoading(): boolean {
    return this.item.isLoading;
  }
}
