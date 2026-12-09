import { Component, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { NgFor} from '@angular/common';
import { ToDoListItemComponentComponent } from '../to-do-list-item-component/to-do-list-item-component.component'
import { ButtonComponent } from '../button-component/button-component.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';



export interface Text {
  id: number;
  text: string;
  isLoading: boolean;
  description:string;
  selectedItemId:number | null;
   
}
export let TEXT: Text[]  =[
    {id: 0, text:'Buy a new gaming laptop', isLoading:true, description:"", selectedItemId:null},
    {id: 1, text:'Complete previous task',isLoading:true,description:"", selectedItemId:null},
    {id: 2, text:'Create some Angular app',isLoading:true,description:"", selectedItemId:null}
]

@Component({
  selector: 'app-to-do-list',
  standalone: true,
  imports: [FormsModule,
    NgFor,
    ToDoListItemComponentComponent,
    MatInputModule,
    MatFormFieldModule,
    ButtonComponent
  ],
  templateUrl: './to-do-list.component.html',
  styleUrls: ['./to-do-list.component.scss']
})

export class ToDoListComponent implements OnInit{
  
  texts = TEXT;
  newItem ='';
  Add_title =" Add task";
  newDescription=' ';
  tooltip ='Add todo';

  onDelete(id: number): Text[] {
    this.texts = this.texts.filter(item => item.id !== id);
    return this.texts;
}
  onAdd(text: string, description: string): Text[] {
    const newId: number = Math.max(0, ...this.texts.map(item => item.id)) + 1;
    const newItem: Text =
    {id: newId+1 ,
     text: text,
     isLoading:true,
     description:description,
     selectedItemId:null
    }
    return this.texts = [...this.texts, newItem];
}
ngOnInit(): void {
  
   setInterval(() => {
      this.texts.forEach((text) => {
        text.isLoading = false;
    });}, 500);
 
  }

}
 



    




