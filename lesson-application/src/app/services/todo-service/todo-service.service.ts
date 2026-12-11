import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export const TASK_STATUSES = ['InProgress', 'Completed'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];
export interface Text {
  id: number;
  name: string;
  isLoading: boolean;
  description:string;
  selectedItemId:number | null;
  status: TaskStatus;
   
}


@Injectable({
  providedIn: 'root'
})
export class TodoServiceService {
 private readonly apiUrl = 'http://localhost:3000/task';
  constructor(private http: HttpClient) { }

  getItems() {
    return this.http.get<Text[]>(this.apiUrl);
  }

  getItemById(id: string | number) {
  return this.http.get<Text>(`${this.apiUrl}/${id}`);
}

  addItem(item: Omit<Text, 'id'>) {
    return this.http.post<Text>(this.apiUrl, item);
  }

  // Изменить элемент целиком
  updateItem(item: Text) {
    return this.http.put<Text>(`${this.apiUrl}/${item.id}`, item);
  }

  // Изменить только статус
  updateItemStatus(id: string, status: TaskStatus) {
    return this.http.patch<Text>(`${this.apiUrl}/${id}`, { status });
  }

  // Удалить элемент
  deleteItem(id: string) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
