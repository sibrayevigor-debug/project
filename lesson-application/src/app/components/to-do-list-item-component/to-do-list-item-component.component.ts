import { Component, Input, Output, EventEmitter,  OnInit} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgIf} from '@angular/common';
import { Text } from '../to-do-list/to-do-list.component';
import { ButtonComponent } from '../button-component/button-component.component';


@Component({
  selector: 'app-to-do-list-item-component',
   standalone: true,
   imports:[NgIf,
    ReactiveFormsModule,
    ButtonComponent
   ],
  templateUrl: './to-do-list-item-component.component.html',
  styleUrls: ['./to-do-list-item-component.component.scss']
})

export class ToDoListItemComponentComponent {
  @Input({ required: true }) item!: Text;
  @Output() delete = new EventEmitter<number>();

  Deleted_title ="Delete"
  tooltip ="Delet todo";
  taskControl = new FormControl('', { nonNullable: true });

   ngOnInit(): void {
     this.taskControl.setValue(this.item.text);
   }
  
  Add_selectedItemId(id: number): void {
    this.item.selectedItemId = id;
  }

  onRemove(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.item.id);

  }
  get isLoading(): boolean {
  return this.item.isLoading;
  }
  get selectedItemI_show(): boolean {
  return this.item.selectedItemId != null;
}
  
}
