import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Router } from '@angular/router'; 
import { Text} from '../../../../services/to-do-api-service/to-do-api-service.service';

@Component({
  selector: 'app-to-do-list-item-component',
  templateUrl: './to-do-list-item-component.component.html',
  styleUrls: ['./to-do-list-item-component.component.scss']
})

export class ToDoListItemComponent implements OnInit{
   // Задача, переданная от родителя (обязательный Input)
  @Input({ required: true }) item!: Text;

  // События, эмитимые в родительский компонент
  @Output() delete = new EventEmitter<number>();                              // удаление
  @Output() edit = new EventEmitter<{editItem: string; id: number}>();        // редактирование
  @Output() status = new EventEmitter<{statusItem: boolean; id: number}>();   // смена статуса

  constructor(private router: Router) {}

  Edit_mode = false;   // флаг режима редактирования
  editItem ='';        // введённое новое имя
  statusItem = false;  // состояние чекбокса статуса
  

  Deleted_tooltip = $localize`:@@tooltipDeleteTodo:Delete todo`;
  Edit_tooltip = $localize`:@@tooltipSaveTodo:Save todo`;


  // Включение режима редактирования (по двойному клику по названию)
  startEdit(event: Event): void {
    event.stopPropagation(); // Блокируем срабатывание клика на <li>
     this.editItem = this.item.name;    
    this.Edit_mode = true;
  }

  // Обработчик кнопки «Delete»
  onRemove(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.item.id);
  }

  // Отправка новых данных в родителя
  onEdit(): void {
    this.edit.emit({editItem: this.editItem,id: this.item.id });
    this.Edit_mode = false;
  }
  
   // Отправка нового статуса в родителя
   onStatus(): void {
    this.status.emit({statusItem: this.statusItem,id: this.item.id});
  }

    ngOnInit(): void {
    this.statusItem = this.item.status === 'Completed';
  }

   // Геттер для удобного доступа к флагу загрузки элемента
  get isLoading(): boolean {
  return this.item.isLoading;
  }

}
