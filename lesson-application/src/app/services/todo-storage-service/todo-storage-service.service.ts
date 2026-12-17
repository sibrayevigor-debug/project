import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { TodoApiService, Text, TaskStatus } from '../to-do-api-service/to-do-api-service.service';

@Injectable({
  providedIn: 'root'
})

export class TodoStorageService {

  // Приватный BehaviorSubject для хранения текущего списка задач
  private tasksSubject = new BehaviorSubject<Text[]>([]);
  
  //Публичный поток (Observable) для подписки в компонентах
  public readonly tasks$: Observable<Text[]> = this.tasksSubject.asObservable();

  constructor(private todoApi: TodoApiService) { }

  //Публичный геттер для получения текущего снимка массива
  public get tasks(): Text[] {
    return this.tasksSubject.getValue();
  }

  //Публичный cеттер для обновление текущего снимка массива
  public set tasks(value: Text[]) {
    this.tasksSubject.next(value);
  }

    // Загрузить все задачи с сервера и положить в BehaviorSubject
    loadItems(): Observable<Text[]> {
    return this.todoApi.getItems().pipe(
      tap((items) => {
        this.tasks = items;
      })
    );
  }

  // Получить одну задачу по id (если нужно для деталей)
  getItemById(id: string | number) : Observable<Text>{
    return this.todoApi.getItemById(id);
  }

  // Добавить задачу
  addItem(newItem: Omit<Text, 'id'>): Observable<Text> {
    return this.todoApi.addItem(newItem).pipe(
      tap((createdItem) => {
        this.tasks = [...this.tasks, createdItem];
      })
    );
  }

   // Обновить задачу целиком
  updateItem(updatedItem: Text): Observable<Text> {
    return this.todoApi.updateItem(updatedItem).pipe(
      tap((savedItem) => {
        this.tasks = this.tasks.map((item) =>
          item.id === savedItem.id ? savedItem : item
        );
      })
    );
  }

   // Изменить статус задачи
  updateItemStatus(id: string, status: TaskStatus): Observable<Text> {
  return this.todoApi.updateItemStatus(id, status).pipe(
    tap((savedItem) =>{
      this.tasks = this.tasks.map((item) =>
          item.id === savedItem.id ? savedItem : item
        );
    })
  )
  }

   // Удалить задачу
   deleteItem(id: string | number): Observable<void> {
    return this.todoApi.deleteItem(String(id)).pipe(
      tap(() => {
        this.tasks = this.tasks.filter(
          (item) => String(item.id) !== String(id)
        );
      })
    );
  }
}

