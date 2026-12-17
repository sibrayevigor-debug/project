import { Component, OnInit, OnDestroy} from '@angular/core';
import { Router } from '@angular/router'; 
import { Subscription , BehaviorSubject, map, Observable, combineLatest} from 'rxjs';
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

  // Список доступных статусов (берётся из константы сервиса)
  statuses = TASK_STATUSES;

  // Массив задач, отображаемых на странице
  texts: Text[] = [];

  // Подписка для предотвращения утечек памяти при закрытии компонента
  private subscription = new Subscription();

  // Ссылка на активный интервал для остановки таймера при закрытии компонента
  private intervalId?: ReturnType<typeof setInterval>;

//Поток текущего значения фильтра 
private filterStatusSubject = new BehaviorSubject<TaskStatus | null>(null);
filterStatus$ = this.filterStatusSubject.asObservable();

filteredTasks$: Observable<Text[]> = combineLatest([
    this.todoService.tasks$,
    this.filterStatus$
  ]).pipe(
    map(([tasks, status]) => 
      status ? tasks.filter(task => task.status === status) : tasks)
  );

  constructor(
    private toastService: ToastService , 
    private todoService: TodoStorageService,
    private router: Router) {}

  // Переход на страницу просмотра конкретной задачи по её id
  Add_selectedItemId(id: number): void {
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
    // Генерируем новый id как максимум существующих + 1
    const newId: number = Math.max(0, ...this.texts.map(item => Number(item.id))) + 1;
    const payload = {
      id: String(newId), // В json-server v1+ id должен быть строкой
      name: newItem.name,
      isLoading: true,
      description: newItem.description,
      status: 'InProgress' as TaskStatus
    };


    this.todoService.addItem(payload).subscribe((createdItem: Text)=>{
    this.toastService.showToast($localize`:@@toastTaskAdd:Task «${createdItem.name}:taskName:» add`);
  });
  }

  // Редактирование названия (PUT)
  onEdit(data: { editItem: string; id: string | number }): void {
    const stringId = String(data.id);
    const item = this.texts.find(item => String(item.id) === stringId);
    if (!item) return; // не нашли — выходим

    const editTitle = item.name; // старое имя для сообщения
    const updatedItem = {
      ...item,
      name: data.editItem
    };

    this.todoService.updateItem(updatedItem).subscribe(()=>{
      this.toastService.showToast($localize`:@@toastTaskEdit:Task «${editTitle}:taskName:» change to «${data.editItem}»`);});
  }

  // Изменение статуса задачи (PUT)
  onStatus(data: { statusItem: boolean; id: string | number }): void {
    const stringId = String(data.id);
    const item = this.texts.find(item => String(item.id) === stringId);
    if (!item) return;

    // true из чекбокса → Completed, иначе InProgress
    const newStatus: TaskStatus = data.statusItem === true ? 'Completed' : 'InProgress';
    const updatedItem = {
      ...item,
      status: newStatus
    };

    // Переводимое название статуса специально для уведомления
  const statusLabel = newStatus === 'Completed'
    ? $localize`:@@statusCompleted:Completed`
    : $localize`:@@statusInProgress:In Progress`;


    this.todoService.updateItem(updatedItem).subscribe(()=>{
      this.toastService.showToast($localize`:@@toastTaskStatus:Task «${item.name}» change to «${statusLabel}»`);});
      
  }

   // Обработчик смены фильтра (вызывается из <select>)
  onStatusFilterChange(status: TaskStatus | null): void {
    this.filterStatusSubject.next(status);
  }

  ngOnInit(): void {
   // Подписываемся на реактивный поток задач из BehaviorSubject
    this.subscription.add(
      this.todoService.tasks$.subscribe((items) => {
        this.texts = items.map((item) => ({ ...item }));
      })
    );

    this.loadTodos();

    // Через 500 мс снимаем флаг isLoading у всех задач
    // (имитация окончания «загрузки» — убирает спиннеры)
  this.intervalId = setInterval(() => {
    this.texts.forEach((text) => {
      text.isLoading = false;
    });
  }, 500);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    if (this.intervalId)  clearInterval(this.intervalId);
  }

  // Геттер возвращает отфильтрованный список: если фильтр null — все задачи,
  // иначе — только совпадающие по статусу
  get filteredTexts() {
    if (this.filterStatus === null) {
      return this.texts;
    }
    return this.texts.filter(item => item.status === this.filterStatus);
  }
}

 



    




