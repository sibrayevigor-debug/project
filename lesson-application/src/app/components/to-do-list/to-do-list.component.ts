import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgFor } from '@angular/common';
import { ToDoListItemComponentComponent } from '../to-do-list-item-component/to-do-list-item-component.component';
import { ButtonComponent } from '../../modules/shared/components/button-component/button-component.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
// Проверьте, что интерфейс Text экспортируется из todo-service.service
import { TEXT, Text } from '../../services/todo-service/todo-service.service';
import { ToastService } from '../../services/toast-service/toast-service.service';

@Component({
  selector: 'app-to-do-list',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgFor,
    ToDoListItemComponentComponent,
    MatInputModule,
    MatFormFieldModule,
    ButtonComponent,
  ],
  templateUrl: './to-do-list.component.html',
  styleUrls: ['./to-do-list.component.scss']
})
export class ToDoListComponent implements OnInit {
  texts = TEXT;

  taskControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  });

  descriptionControl = new FormControl('', { nonNullable: true });

  Add_title = 'Add task';
  tooltip = 'Add todo';

  constructor(private toastService: ToastService) {}

  onDelete(id: number): void {
    const index = TEXT.findIndex(item => item.id === id);
    if (index !== -1) {
      const deletedTitle = TEXT[index].text;
      TEXT.splice(index, 1);
      this.toastService.showToast(`Task «${deletedTitle}» deleted`);
    }
  }

  onAdd(): void {
    const text = this.taskControl.value;
    const newId: number = Math.max(0, ...this.texts.map(item => item.id)) + 1;

    TEXT.push({
      id: newId,
      text: this.taskControl.value,
      isLoading: true,
      description: this.descriptionControl.value,
      selectedItemId: null
    });

    this.toastService.showToast(`Task «${text}» add`);
    
    // Обязательно со скобками () для вызова метода сброса
    this.taskControl.reset();
    this.descriptionControl.reset();
  }

  onEdit(data: { editItem: string; id: number }): void {
    const item = TEXT.find(item => item.id === data.id);
    if (item) {
      const oldTitle = item.text;
      item.text = data.editItem;
      this.toastService.showToast(`Task «${oldTitle}» change to «${data.editItem}»`);
    }
  }

  ngOnInit(): void {
    setInterval(() => {
      this.texts.forEach((text) => {
        text.isLoading = false;
      });
    }, 500);
  }
}
 



    




