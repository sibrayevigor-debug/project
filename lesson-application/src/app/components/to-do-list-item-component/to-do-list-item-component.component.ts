import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router'; 
import { Text } from '../../services/todo-service/todo-service.service';

@Component({
  selector: 'app-to-do-list-item-component',
  templateUrl: './to-do-list-item-component.component.html',
  styleUrls: ['./to-do-list-item-component.component.scss']
})

export class ToDoListItemComponent {
  @Input({ required: true }) item!: Text;
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<{editItem: string; id: number}>();
  @Output() status = new EventEmitter<{statusItem: boolean; id: number}>();

  constructor(private router: Router) {}

  Edit_mode = false;
  editItem ='';
  statusItem = false;
  

  Deleted_tooltip ="Delet todo";
  Edit_tooltip ="Save todo";

  Add_selectedItemId(id: number, event: Event): void {
  // Не переходим по маршруту, если включен режим редактирования
  if (this.Edit_mode) {
    return;
  }
  this.router.navigate(['/tasks', id]);
}

  startEdit(event: Event): void {
    event.stopPropagation(); // Блокируем срабатывание клика на <li>
    this.Edit_mode = true;
  }

  onRemove(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.item.id);
  }

  onEdit(): void {
    this.edit.emit({editItem: this.editItem,id: this.item.id });
  }
  
   onStatus(): void {
    this.status.emit({statusItem: this.statusItem,id: this.item.id});
  }

  get isLoading(): boolean {
  return this.item.isLoading;
  }

  get selectedItemI_show(): boolean {
  return this.item.selectedItemId != null;
  }
}
