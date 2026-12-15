import { Component, OnInit } from '@angular/core'; // Добавили OnInit
import { TASK_STATUSES, TaskStatus,Text, TodoServiceService } from '../../../../services/todo-service/todo-service.service';

@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit { // Реализуем OnInit

  // Массив задач, отображаемых на странице
  texts: Text[] = [];
   statuses = TASK_STATUSES;

  constructor(private todoService: TodoServiceService) {}

  // Вызываем загрузку при инициализации компонента
  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getItems().subscribe((items) => {
      this.texts = items.map((item) => ({
        ...item
      }));
    });
  }

  getTasksByStatus(status: TaskStatus): Text[] {
    return this.texts.filter((item) => item.status === status);
  }

}
