import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { NgIf} from '@angular/common';
import { Text } from '../../services/todo-service/todo-service.service'
import {SharedModule} from '../../modules/shared/shared.module'
import { ButtonComponent } from '../../modules/shared/components/button-component/button-component.component';

@Component({
  selector: 'app-to-do-list-item-component',
   standalone: true,
   imports:[FormsModule,
    NgIf,
    ButtonComponent,
    SharedModule
   ],
  templateUrl: './to-do-list-item-component.component.html',
  styleUrls: ['./to-do-list-item-component.component.scss']
})

export class ToDoListItemComponentComponent {
  @Input({ required: true }) item!: Text;
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<{editItem: string; id: number}>();
  @Output() status = new EventEmitter<{statusItem: boolean; id: number}>();

  Edit_mode = false;
  editItem ='';
  statusItem = false;
  

  Deleted_tooltip ="Delet todo";

  Edit_tooltip ="Save todo";

  Add_selectedItemId(id: number, event: MouseEvent): void {
  this.item.selectedItemId = id;

  const target = event.target as HTMLElement;
  if (target.tagName !== 'INPUT') {
    this.Edit_mode = false;
    }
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
