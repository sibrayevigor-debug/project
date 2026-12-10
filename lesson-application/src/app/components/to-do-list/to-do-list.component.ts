import { Component, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { NgFor} from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ToDoListItemComponentComponent } from '../to-do-list-item-component/to-do-list-item-component.component'
import { ButtonComponent } from '../../modules/shared/components/button-component/button-component.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {TaskStatus,TASK_STATUSES, TodoServiceService, Text} from '../../services/todo-service/todo-service.service'
import {ToastService} from '../../services/toast-service/toast-service.service'
import {TodoCreateItemComponent , Item} from '../todo-create-item/todo-create-item.component'

@Component({
  selector: 'app-to-do-list',
  standalone: true,
  imports: [FormsModule,
    NgFor,
    HttpClientModule,
    ToDoListItemComponentComponent,
    MatInputModule,
    MatFormFieldModule,
    ButtonComponent,
    TodoCreateItemComponent
  ],
  templateUrl: './to-do-list.component.html',
  styleUrls: ['./to-do-list.component.scss']
})

export class ToDoListComponent implements OnInit{
  
  
  filterStatus: TaskStatus | null = null;
  statuses = TASK_STATUSES;
  texts: Text[] = [];

  constructor(private toastService: ToastService , private todoService: TodoServiceService) {}

    // Загрузка задач из Fake API (GET)
  loadTodos(): void {
    this.todoService.getItems().subscribe((items) => {
      this.texts = items.map((item) => ({
        ...item,
        isLoading: true,
        selectedItemId: null,
      }));

      setTimeout(() => {
        this.texts.forEach((text) => {
          text.isLoading = false;
        });
      }, 500);
    });
  }

// Удаление (DELETE)
  onDelete(id: string | number): void {
    const stringId = String(id);
    const index = this.texts.findIndex(item => item.id === id);
    if (index === -1) return

      const deletedTitle = this.texts[index].name;
      this.todoService.deleteItem(stringId).subscribe(() => {
      this.texts.splice(index, 1); 
      this.toastService.showToast(`Task «${deletedTitle}» deleted`);
      });
  }

 // Добавление (POST)
  onAdd(newItem:Item ): void {
    const newId: number = Math.max(0, ...this.texts.map(item => item.id)) + 1;
    const payload = {
    id: String(newId), // В json-server v1+ id должен быть строкой
    name: newItem.name,
    isLoading: false,
    description: newItem.description,
    selectedItemId: null,
    status: 'InProgress' as TaskStatus
  };

    this.todoService.addItem(payload).subscribe((createdItem)=>{
    const addedItem = { ...createdItem, isLoading: true };
    this.texts.push(addedItem);
    this.toastService.showToast(`Task «${createdItem.name}» add`);
    /*
    setTimeout(() => {
      addedItem.isLoading = false;
    }, 500);
    */
  });

  }

  // Редактирование названия (PUT / PATCH)
  onEdit(data: { editItem: string; id: string | number}): void {
     const stringId = String(data.id);
     const item = this.texts.find(item => String(item.id) === stringId);
     if (!item) return
      
     const editTitle = item.name;
     const updatedItem = {
    ...item,
    name: data.editItem,
    isLoading: false, // оставляем поле, чтобы соответствовать типу Text
    };

    this.todoService.updateItem(updatedItem).subscribe(()=>{
      item.name = data.editItem;
      this.toastService.showToast(`Task «${editTitle}» change to «${data.editItem}»`);});
  }

 // Изменение статуса (PUT / PATCH)
  onStatus(data: {statusItem: boolean; id: string | number}): void {
    const stringId = String(data.id);
     const item = this.texts.find(item => String(item.id) === stringId);
     if (!item) return
      
     const newStatus: TaskStatus =
     data.statusItem === true ? 'Completed' : 'InProgress';
     const updatedItem = {
    ...item,
    status: newStatus,
    isLoading: false, // оставляем поле, чтобы соответствовать типу Text
    };

    this.todoService.updateItem(updatedItem).subscribe(()=>{
      item.status = newStatus;
      this.toastService.showToast(`Task «${item.name}» change to «${item.status}»`);});
  }

  onStatusFilterChange(status: TaskStatus | null): void {
    this.filterStatus = status;
  }

  
  ngOnInit(): void {
 
  this.todoService.getItems().subscribe((items) => {
    this.texts = items.map((item) => ({
      ...item,
      isLoading: true,
    }));
  });

 
  setInterval(() => {
    this.texts.forEach((text) => {
      text.isLoading = false;
    });
  }, 500);
  }

  get filteredTexts() {
    if (this.filterStatus === null) {
      return this.texts;
    }
    return this.texts.filter(item => item.status === this.filterStatus);
  }
}

 



    




