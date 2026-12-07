import { Component} from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { NgFor } from '@angular/common';
import { ToDoListItemComponentComponent } from '../to-do-list-item-component/to-do-list-item-component.component'
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';



export interface Text {
  id: number;
  text: string;
}
export let TEXT: Text[]  =[
    {id: 0, text:'Buy a new gaming laptop'},
    {id: 1, text:'Complete previous task'},
    {id: 2, text:'Create some Angular app'}
]

@Component({
  selector: 'app-to-do-list',
  standalone: true,
  imports: [FormsModule,
    NgFor,
    ToDoListItemComponentComponent,
    MatInputModule,
     MatFormFieldModule
  ],
  templateUrl: './to-do-list.component.html',
  styleUrls: ['./to-do-list.component.scss']
})



export class ToDoListComponent {
  
  texts = TEXT;
  newItem ='';

  onDelete(id: number): Text[] {
    this.texts = this.texts.filter(item => item.id !== id);
    return this.texts;

}
  onAdd(text: string): Text[] {

    const newId: number = Math.max(0, ...this.texts.map(item => item.id)) + 1;
    const newItem: Text =
    {id: newId+1 ,
     text: text,
    }
    return this.texts = [...this.texts, newItem];
  }

}
 




