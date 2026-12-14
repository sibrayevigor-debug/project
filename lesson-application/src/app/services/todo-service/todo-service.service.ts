import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError} from 'rxjs/operators';

// Константный список статусов задачи
export const TASK_STATUSES = ['InProgress', 'Completed'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

// Модель задачи
export interface Text {
  id: number;
  name: string;
  isLoading: boolean;
  description:string;
  status: TaskStatus;
   
}

@Injectable({
  providedIn: 'root'
})
export class TodoServiceService {
 // Базовый URL Fake API (json-server)
 private readonly apiUrl = 'http://localhost:3000/task';

  constructor(private http: HttpClient) { }

  // GET: список всех задач
  getItems(): Observable<Text[]> {
    return this.http.get<Text[]>(this.apiUrl).pipe(
      catchError((err) => {
        console.error('Ошибка загрузки задач:', err);
        return throwError(()=>err);
      })
    );
  }

  // GET: одна задача по id
  getItemById(id: string | number): Observable<Text> {
  return this.http.get<Text>(`${this.apiUrl}/${id}`);
  } 

   // POST: создание новой задачи (id назначается сервером)
  addItem(item: Omit<Text, 'id'>): Observable<Text> {
    return this.http.post<Text>(this.apiUrl, item);
  }

  // PUT: полное обновление задачи
  updateItem(item: Text): Observable<Text[]> {
    return this.http.put<Text[]>(`${this.apiUrl}/${item.id}`, item);
  }

  // PATCH: обновление только статуса
  updateItemStatus(id: string, status: TaskStatus): Observable<Text[]> {
    return this.http.patch<Text[]>(`${this.apiUrl}/${id}`, { status });
  }

  // DELETE: удаление задачи
  deleteItem(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
