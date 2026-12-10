import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../modules/shared/components/button-component/button-component.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {ToastService} from '../../services/toast-service/toast-service.service'



export interface Item {
  name: string;
  description:string;  
}

@Component({
  selector: 'app-todo-create-item',
  standalone: true,
  imports: [FormsModule,
    MatInputModule,
    MatFormFieldModule,
    ButtonComponent,
    TodoCreateItemComponent
  ],
  templateUrl: './todo-create-item.component.html',
  styleUrls: ['./todo-create-item.component.scss']
})
export class TodoCreateItemComponent {
  
  @Output() ITEM = new EventEmitter<Item>();

  newName ='';
  newDescription=' ';
  tooltip ='Add todo';

  onBroadcast(newName: string, newDescription: string): void{
    const newItem: Item =
    {
       name: this.newName,
       description: this.newDescription 
    };

    this.ITEM.emit(newItem);
  }

}
