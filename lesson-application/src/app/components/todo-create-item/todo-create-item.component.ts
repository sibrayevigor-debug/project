
import { Component, EventEmitter, Output } from '@angular/core';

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
