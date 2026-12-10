import { Component, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { NgFor} from '@angular/common';
import { ToDoListItemComponentComponent } from '../to-do-list-item-component/to-do-list-item-component.component'
import { ButtonComponent } from '../../modules/shared/components/button-component/button-component.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {TEXT,TaskStatus,TASK_STATUSES} from '../../services/todo-service/todo-service.service'
import {ToastService} from '../../services/toast-service/toast-service.service'

@Component({
  selector: 'app-to-do-list',
  standalone: true,
  imports: [FormsModule,
    NgFor,
    ToDoListItemComponentComponent,
    MatInputModule,
    MatFormFieldModule,
    ButtonComponent,
  ],
  templateUrl: './to-do-list.component.html',
  styleUrls: ['./to-do-list.component.scss']
})

export class ToDoListComponent implements OnInit{
  
  
  filterStatus: TaskStatus | null = null;
  statuses = TASK_STATUSES;
  texts = TEXT;

  newItem ='';
  newDescription=' ';
  tooltip ='Add todo';

  constructor(private toastService: ToastService) {}

  onDelete(id: number): void {
    const index = TEXT.findIndex(item => item.id === id);
    if (index !== -1) {
      const deletedTitle = TEXT[index].text;
      TEXT.splice(index, 1); 
      this.toastService.showToast(`Task «${deletedTitle}» deleted`);
     }
  }

  onAdd(text: string, description: string): void {
    const newId: number = Math.max(0, ...this.texts.map(item => item.id)) + 1;
    TEXT.push({id: newId+1 ,
     text: text,
     isLoading:true,
     description:description,
     selectedItemId:null,
     status:'InProgress'
    });
    this.toastService.showToast(`Task «${text}» add`);
  }

  onEdit(data: { editItem: string; id: number }): void {
     const item = TEXT.find(item => item.id === data.id);
     const EditTitle = TEXT[data.id].text;
     if (item)  item.text = data.editItem; 
    this.toastService.showToast(`Task «${EditTitle}» change to «${data.editItem}»`);
  }

  onStatus(data: {statusItem: boolean; id: number}): void {
     const item = TEXT.find(item => item.id === data.id);
     if (item)  item.status = data.statusItem===true?'Completed':'InProgress'; 
    this.toastService.showToast(`Status task «${item?.text}» change to «${item?.status}»`);
  }

  onStatusFilterChange(status: TaskStatus | null): void {
    this.filterStatus = status;
  }
  ngOnInit(): void {
   setInterval(() => {
      this.texts.forEach((text) => {
        text.isLoading = false;
    });}, 500);
  }

  get filteredTexts() {
    if (this.filterStatus === null) {
      return this.texts;
    }
    return this.texts.filter(item => item.status === this.filterStatus);
  }
}

 



    




