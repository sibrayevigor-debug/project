import { Component, Input, Output, EventEmitter,  OnInit} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Text } from '../to-do-list/to-do-list.component';


@Component({
  selector: 'app-to-do-list-item-component',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './to-do-list-item-component.component.html',
  styleUrls: ['./to-do-list-item-component.component.scss']
})
export class ToDoListItemComponentComponent implements OnInit {
  @Input({ required: true }) item!: Text;
  @Output() delete = new EventEmitter<number>();

  
   taskControl = new FormControl('', { nonNullable: true });

   ngOnInit(): void {
     this.taskControl.setValue(this.item.text);
   }
   
  onRemove(): void {
    this.delete.emit(this.item.id);

  }
}
