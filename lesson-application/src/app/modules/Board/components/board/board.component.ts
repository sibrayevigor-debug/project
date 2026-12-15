import { Component, OnInit } from '@angular/core'; // Добавили OnInit
import { Text, TodoApiService } from '../../../../services/to-do-api-service/to-do-api-service.service';

@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit { // Реализуем OnInit

  // Массив задач, отображаемых на странице
  texts: Text[] = [];

  constructor(private todoService: TodoApiService) {}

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
