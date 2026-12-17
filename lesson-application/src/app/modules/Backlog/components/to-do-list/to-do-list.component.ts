import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router'; 
import { Subscription, BehaviorSubject, map, Observable, combineLatest } from 'rxjs';
import { TaskStatus, TASK_STATUSES, Text } from '../../../../services/to-do-api-service/to-do-api-service.service';
import { ToastService } from '../../../../services/toast-service/toast-service.service';
import { TodoStorageService } from '../../../../services/todo-storage-service/todo-storage-service.service';
import { Item } from '../todo-create-item/todo-create-item.component';

@Component({
  selector: 'app-to-do-list',
  templateUrl: './to-do-list.component.html',
  styleUrls: ['./to-do-list.component.scss']
})
export class ToDoListComponent implements OnInit, OnDestroy {
  // Текущий фильтр по статусу (null — показать все задачи)
  filterStatus: TaskStatus | null = null;

  // Список доступных статусов
  statuses = TASK_STATUSES;

  // Массив задач
  texts: Text[] = [];

  private subscription = new Subscription();
  private intervalId?: ReturnType<typeof setInterval>;

  // Поток текущего значения фильтра 
  private filterStatusSubject = new BehaviorSubject<TaskStatus | null>(null);
  filterStatus$ = this.filterStatusSubject.asObservable();

  // Поток состояния загрузки: изначально true (крутится спиннер)
  private isLoadingSubject = new BehaviorSubject<boolean>(true);

  filteredTasks$: Observable<Text[]> = combineLatest([
    this.todoService.tasks$,
    this.filterStatus$,
    this.isLoadingSubject
  ]).pipe(
    map(([tasks, status,isLoading]) => {
      const filtered = status ? tasks.filter(task => task.status === status) : tasks;
      return filtered.map(task => ({ ...task, isLoading }));
    })
  );

  constructor(
    private toastService: ToastService, 
    private todoService: TodoStorageService,
    private router: Router
  ) {}

  // Переход на страницу просмотра конкретной задачи по её id (поддерживаем string и number)
  Add_selectedItemId(id: string | number): void {
    this.router.navigate(['/tasks', id]);
  }

  // Загрузка задач из Fake API (GET)
  loadTodos(): void {
    this.todoService.loadItems().subscribe();
  }

  // Удаление (DELETE)
  onDelete(id: string | number): void {
    const stringId = String(id);
    const itemToDelete = this.texts.find((item) => String(item.id) === stringId);
    if (!itemToDelete) return;

    const deletedTitle = itemToDelete.name;
    this.todoService.deleteItem(stringId).subscribe(() => {
      this.toastService.showToast($localize`:@@toastTaskDeleted:Task «${deletedTitle}:taskName:» deleted`);
    });
  }

  // Добавление (POST)
   onAdd(newItem: Item): void {
    const newId: number = Math.max(0, ...this.texts.map(item => Number(item.id) || 0)) + 1;
    const payload = {
      id: String(newId),
      name: newItem.name,
      isLoading: true,
      description: newItem.description,
      status: 'InProgress' as TaskStatus
    };

    this.todoService.addItem(payload).subscribe((createdItem: Text) => {
      this.toastService.showToast($localize`:@@toastTaskAdd:Task «${createdItem.name}:taskName:» add`);
    });
  }

  // Редактирование названия (PUT)
  onEdit(data: { editItem: string; id: string | number }): void {
    const stringId = String(data.id);
    const item = this.texts.find(item => String(item.id) === stringId);
    if (!item) return;

    const editTitle = item.name;
    const updatedItem = {
      ...item,
      name: data.editItem
    };

    this.todoService.updateItem(updatedItem).subscribe(() => {
      this.toastService.showToast($localize`:@@toastTaskEdit:Task «${editTitle}:taskName:» change to «${data.editItem}»`);
    });
  }

  // Изменение статуса задачи (PUT)
  onStatus(data: { statusItem: boolean; id: string | number }): void {
    const stringId = String(data.id);
    const item = this.texts.find(item => String(item.id) === stringId);
    if (!item) return;

    const newStatus: TaskStatus = data.statusItem === true ? 'Completed' : 'InProgress';
    const updatedItem = {
      ...item,
      status: newStatus
    };

    const statusLabel = newStatus === 'Completed'
      ? $localize`:@@statusCompleted:Completed`
      : $localize`:@@statusInProgress:In Progress`;

    this.todoService.updateItem(updatedItem).subscribe(() => {
      this.toastService.showToast($localize`:@@toastTaskStatus:Task «${item.name}» change to «${statusLabel}»`);
    });
  }

  // Синхронизируем оба способа фильтрации
  onStatusFilterChange(status: TaskStatus | null): void {
    this.filterStatus = status;
    this.filterStatusSubject.next(status);
  }

  ngOnInit(): void {
    this.subscription.add(
      this.todoService.tasks$.subscribe((items) => {
        this.texts = items.map((item) => ({ ...item }));
      })
    );

    this.loadTodos();

    setTimeout(() => {
      this.isLoadingSubject.next(false);
    }, 500);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    if (this.intervalId) clearInterval(this.intervalId);
  }
}


 



    




