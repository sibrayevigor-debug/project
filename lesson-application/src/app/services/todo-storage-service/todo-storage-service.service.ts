import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { TodoApiService, Text, TaskStatus } from '../to-do-api-service/to-do-api-service.service';

@Injectable({
  providedIn: 'root'
})
export class TodoStorageServiceService {

  // 1. Приватный BehaviorSubject для хранения текущего списка задач
  private tasksSubject = new BehaviorSubject<Text[]>([]);
  
   public readonly tasks$: Observable<Text[]> = this.tasksSubject.asObservable();

  constructor() { }
}
