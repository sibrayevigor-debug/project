import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgFor } from '@angular/common';
import { ToDoListItemComponentComponent } from '../to-do-list-item-component/to-do-list-item-component.component';
import { ButtonComponent } from '../../modules/shared/components/button-component/button-component.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TEXT} from '../../services/todo-service/todo-service.service';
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

  // Объединяем поля в FormGroup — это активирует (ngSubmit) на теге <form>
  todoForm = new FormGroup({
    task: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    description: new FormControl('', {
      nonNullable: true
    })
  });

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
    if (this.todoForm.invalid || !this.todoForm.controls.task.value.trim()) {
      return;
    }

    const { task, description } = this.todoForm.getRawValue();
    const trimmedTask = task.trim();
    const newId: number = Math.max(0, ...this.texts.map(item => item.id)) + 1;

    TEXT.push({
      id: newId,
      text: trimmedTask,
      isLoading: true,
      description: description,
      selectedItemId: null
    });

    this.toastService.showToast(`Task «${trimmedTask}» add`);
    this.todoForm.reset();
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

 



    




