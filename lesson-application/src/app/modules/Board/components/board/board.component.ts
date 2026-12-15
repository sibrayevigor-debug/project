
import { Component, OnInit, OnDestroy } from '@angular/core'; 
import { Subscription } from 'rxjs';
import { TodoStorageService } from '../../../../services/todo-storage-service/todo-storage-service.service';
import { TASK_STATUSES, TaskStatus,Text, TodoApiService } from '../../../../services/to-do-api-service/to-do-api-service.service';


@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit , OnDestroy{ // Реализуем OnInit

  // Массив задач, отображаемых на странице
  texts: Text[] = [];
   statuses = TASK_STATUSES;

  private subscription = new Subscription();

  constructor(
  private todoService: TodoStorageService,) {}

  // Вызываем загрузку при инициализации компонента
  ngOnInit(): void {
    this.subscription.add(
      this.todoService.tasks$.subscribe((item) =>{
        this.texts = item;
      })
    );

    if (this.todoService.tasks.length ==0){
      this.loadTodos
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadTodos(): void {
    this.todoService.loadItems().subscribe();
  }

  getTasksByStatus(status: TaskStatus): Text[] {
    return this.texts.filter((item) => item.status === status);
  }

}
