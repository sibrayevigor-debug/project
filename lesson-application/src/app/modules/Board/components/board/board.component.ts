
import { Component, OnInit } from '@angular/core'; 
import { Subscription, Observable, map } from 'rxjs';
import { TodoStorageService} from '../../../../services/todo-storage-service/todo-storage-service.service';
import { TASK_STATUSES,  TaskStatus,Text} from '../../../../services/to-do-api-service/to-do-api-service.service';


@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit { 


  // Словарь потоков для каждого статуса, чтобы не пересоздавать Observable в шаблоне
  tasksByStatus$!: Record<TaskStatus, Observable<Text[]>>;

  statuses = TASK_STATUSES;
  
  constructor(
  private todoService: TodoStorageService,) {}

  // Вызываем загрузку при инициализации компонента
  ngOnInit(): void {
    //Загружаем задачи с сервера, если в хранилище ещё пусто
     if (this.todoService.tasks.length === 0) {
      this.todoService.loadItems().subscribe();
     }

      // Создаём реактивные потоки по статусам на основе потока из TodoStorageService
      this.tasksByStatus$ = {
      InProgress: this.getTasksByStatus$('InProgress'),
      Completed: this.getTasksByStatus$('Completed')
    };
  }


  private getTasksByStatus$(status: TaskStatus): Observable<Text[]> {
    return this.todoService.tasks$.pipe(
    map((items) => items.filter((item) => item.status === status))
    );
  }
}
