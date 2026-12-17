

import { Component, Input, Output, EventEmitter,  OnInit} from '@angular/core';
import { FormsModule ,FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgIf} from '@angular/common';
import { Text } from '../../services/todo-service/todo-service.service'
import { ButtonComponent } from '../../modules/shared/components/button-component/button-component.component';


@Component({
  selector: 'app-to-do-list-item-component',
   standalone: true,

   imports:[
    FormsModule,
    NgIf,
    ReactiveFormsModule,
    ButtonComponent
   ],
  templateUrl: './to-do-list-item-component.component.html',
  styleUrls: ['./to-do-list-item-component.component.scss']
})

export class ToDoListItemComponentComponent {
  @Input({ required: true }) item!: Text;
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<{ editItem: string; id: number }>();

  Edit_mode = false;
  editItem ='';
  taskControl = new FormControl('', { nonNullable: true });

  Deleted_title ="Delete";
  Deleted_tooltip ="Delet todo";

  Edit_title ="Save";
  Edit_tooltip ="Save todo";

  Add_selectedItemId(id: number, event: MouseEvent): void {
  this.item.selectedItemId = id;

  const target = event.target as HTMLElement;
  if (target.tagName !== 'INPUT') {
    this.Edit_mode = false;
  }
}

  ngOnInit(): void {
     this.taskControl.setValue(this.item.text);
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

  get isLoading(): boolean {
  return this.item.isLoading;
  }
  get selectedItemI_show(): boolean {
  return this.item.selectedItemId != null;
}
}
