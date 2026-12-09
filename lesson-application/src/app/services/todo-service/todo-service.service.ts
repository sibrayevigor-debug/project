import { Injectable } from '@angular/core';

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

@Injectable({
  providedIn: 'root'
})
export class TodoServiceService {

  constructor() { }
}
