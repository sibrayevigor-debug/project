import { Component, OnInit} from '@angular/core';
import { Router } from '@angular/router'; 
import { TaskStatus, TASK_STATUSES, TodoServiceService, Text } from '../../services/todo-service/todo-service.service';
import { ToastService } from '../../services/toast-service/toast-service.service';
import { Item } from '../todo-create-item/todo-create-item.component';

@Component({
  selector: 'app-to-do-list',
  templateUrl: './to-do-list.component.html',
  styleUrls: ['./to-do-list.component.scss']
})
<<<<<<< HEAD

export class ToDoListComponent implements OnInit {
  
    // Текущий фильтр по статусу (null — показать все задачи)
=======
export class ToDoListComponent implements OnInit {
>>>>>>> Работа-с-формами-ДЗ
  filterStatus: TaskStatus | null = null;

    // Список доступных статусов (берётся из константы сервиса)
  statuses = TASK_STATUSES;

   // Массив задач, отображаемых на странице
  texts: Text[] = [];

  constructor(
<<<<<<< HEAD
    private toastService: ToastService , 
    private todoService: TodoServiceService,
    private router: Router) {}

  // Переход на страницу просмотра конкретной задачи по её id
  Add_selectedItemId(id: number): void {
  this.router.navigate(['/tasks', id]);
  }
=======
    private toastService: ToastService,
    private todoService: TodoServiceService
  ) {}
>>>>>>> Работа-с-формами-ДЗ

  // Загрузка задач из Fake API (GET)
  loadTodos(): void {
    this.todoService.getItems().subscribe((items) => {
      this.texts = items.map((item) => ({
        ...item
      }));
    });
  }

  // Удаление (DELETE)
  onDelete(id: string | number): void {
    const stringId = String(id);
    const index = this.texts.findIndex(item => item.id === id);
    if (index === -1) return;

    const deletedTitle = this.texts[index].name;
    this.todoService.deleteItem(stringId).subscribe(() => {
      this.texts.splice(index, 1);
      this.toastService.showToast(`Task «${deletedTitle}» deleted`);
    });
  }

<<<<<<< HEAD
 // Добавление (POST)
  onAdd(newItem:Item ): void {
    // Генерируем новый id как максимум существующих + 1
    const newId: number = Math.max(0, ...this.texts.map(item => item.id)) + 1;
    const payload = {
    id: String(newId), // В json-server v1+ id должен быть строкой
    name: newItem.name,
    isLoading: true,
    description: newItem.description,
    status: 'InProgress' as TaskStatus
  };

    this.todoService.addItem(payload).subscribe((createdItem)=>{
    const addedItem = { ...createdItem};
    this.texts.push(addedItem);
    this.toastService.showToast(`Task «${createdItem.name}» add`);
  });
  }

  // Редактирование названия (PUT)
  onEdit(data: { editItem: string; id: string | number}): void {
     const stringId = String(data.id);
     const item = this.texts.find(item => String(item.id) === stringId);
     if (!item) return// не нашли — выходим
      
     const editTitle = item.name;// старое имя для сообщения
     const updatedItem = {
    ...item,
    name: data.editItem
    };

    this.todoService.updateItem(updatedItem).subscribe(()=>{
      item.name = data.editItem;// обновляем локально
      this.toastService.showToast(`Task «${editTitle}» change to «${data.editItem}»`);});
  }

 // Изменение статуса задачи (PUT)
  onStatus(data: {statusItem: boolean; id: string | number}): void {
    const stringId = String(data.id);
     const item = this.texts.find(item => String(item.id) === stringId);
     if (!item) return
      
     // true из чекбокса → Completed, иначе InProgress
     const newStatus: TaskStatus = data.statusItem === true ? 'Completed' : 'InProgress';
     const updatedItem = {
    ...item,
    status: newStatus
=======
  // Добавление (POST)
  onAdd(newItem: Item): void {
    const newId: number = Math.max(0, ...this.texts.map(item => Number(item.id))) + 1;
    const payload = {
      id: String(newId), // В json-server v1+ id должен быть строкой
      name: newItem.name,
      isLoading: false,
      description: newItem.description,
      selectedItemId: null,
      status: 'InProgress' as TaskStatus
    };

    this.todoService.addItem(payload).subscribe((createdItem) => {
      const addedItem = { ...createdItem, isLoading: true };
      this.texts.push(addedItem);
      this.toastService.showToast(`Task «${createdItem.name}» add`);
    });
  }

  // Редактирование названия (PUT / PATCH)
  onEdit(data: { editItem: string; id: string | number }): void {
    const stringId = String(data.id);
    const item = this.texts.find(item => String(item.id) === stringId);
    if (!item) return;

    const editTitle = item.name;
    const updatedItem = {
      ...item,
      name: data.editItem,
      isLoading: false, // оставляем поле, чтобы соответствовать типу Text
    };

    this.todoService.updateItem(updatedItem).subscribe(() => {
      item.name = data.editItem;
      this.toastService.showToast(`Task «${editTitle}» change to «${data.editItem}»`);
    });
  }

  // Изменение статуса (PUT / PATCH)
  onStatus(data: { statusItem: boolean; id: string | number }): void {
    const stringId = String(data.id);
    const item = this.texts.find(item => String(item.id) === stringId);
    if (!item) return;

    const newStatus: TaskStatus = data.statusItem === true ? 'Completed' : 'InProgress';
    const updatedItem = {
      ...item,
      status: newStatus,
      isLoading: false, // оставляем поле, чтобы соответствовать типу Text
>>>>>>> Работа-с-формами-ДЗ
    };

    this.todoService.updateItem(updatedItem).subscribe(() => {
      item.status = newStatus;
      this.toastService.showToast(`Task «${item.name}» change to «${item.status}»`);
    });
  }

   // Обработчик смены фильтра (вызывается из <select>)
  onStatusFilterChange(status: TaskStatus | null): void {
    this.filterStatus = status;
  }

  ngOnInit(): void {
<<<<<<< HEAD
    // Первичная загрузка задач при инициализации компонента
  this.todoService.getItems().subscribe((items) => {
    this.texts = items.map((item) => ({
      ...item
    }));
  });

    // Через 500 мс снимаем флаг isLoading у всех задач
    // (имитация окончания «загрузки» — убирает спиннеры)
  setInterval(() => {
    this.texts.forEach((text) => {
      text.isLoading = false;
=======
    this.todoService.getItems().subscribe((items) => {
      this.texts = items.map((item) => ({
        ...item,
        isLoading: true,
      }));
>>>>>>> Работа-с-формами-ДЗ
    });

    setInterval(() => {
      this.texts.forEach((text) => {
        text.isLoading = false;
      });
    }, 500);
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

 



    




