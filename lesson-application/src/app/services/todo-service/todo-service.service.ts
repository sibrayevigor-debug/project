import { Injectable } from '@angular/core';

export const TASK_STATUSES = ['InProgress', 'Completed'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];
export interface Text {
  id: number;
  text: string;
  isLoading: boolean;
  description:string;
  selectedItemId:number | null;
  status: TaskStatus;
   
}
export let TEXT: Text[]  =[
    {id: 0, text:'Buy a new gaming laptop', isLoading:true, description:"", selectedItemId:null, status:'InProgress'},
    {id: 1, text:'Complete previous task',isLoading:true,description:"", selectedItemId:null, status:'InProgress'},
    {id: 2, text:'Create some Angular app',isLoading:true,description:"", selectedItemId:null, status:'InProgress'}
]

@Injectable({
  providedIn: 'root'
})
export class TodoServiceService {

  constructor() { }
}
