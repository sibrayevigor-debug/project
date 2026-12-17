import { NgModule, OnInit } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // нужен для Angular Material
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { SharedModule } from './modules/shared/shared.module';
import { TodoStorageService } from './services/todo-storage-service/todo-storage-service.service';

const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  {
    path: 'tasks',
    loadChildren: () => import('./modules/Backlog/Backlog.module').then(m => m.BacklogModule)
  },
  {
    path: 'board',
    loadChildren: () => import('./modules/Board/Board.module').then(m => m.BoardModule)
  },
  { path: '**', redirectTo: '/tasks' }
];

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    MatInputModule,
    MatFormFieldModule,
    SharedModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule implements OnInit { 

  constructor(private todoService: TodoStorageService) { }

  ngOnInit(): void {
    this.todoService.loadItems().subscribe();
  }

}
