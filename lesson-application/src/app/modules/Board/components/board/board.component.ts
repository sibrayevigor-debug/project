import { Component, OnInit } from '@angular/core'; // Добавили OnInit
import { Text, TodoServiceService } from '../../../../services/todo-service/todo-service.service';

@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit { // Реализуем OnInit

  // Массив задач, отображаемых на странице
  texts: Text[] = [];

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

}
