import { Component, Inject, LOCALE_ID, OnInit } from '@angular/core';
import { TodoStorageService } from './services/todo-storage-service/todo-storage-service.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  public currentLocale: string;
  title = 'lesson-application';

  constructor(
    private todoService: TodoStorageService,
    @Inject(LOCALE_ID) locale: string
  ) {
    this.currentLocale = locale;
  }

  ngOnInit(): void {
    this.todoService.loadItems().subscribe();
  }
}
