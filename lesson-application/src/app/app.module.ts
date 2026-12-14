import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // нужен для Angular Material
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { SharedModule } from './modules/shared/shared.module';
import { ToDoListComponent } from './modules/Backlog/components/to-do-list/to-do-list.component';
import { ToDoListItemComponent } from './modules/Backlog/components/to-do-list-item-component/to-do-list-item-component.component';
import { TodoCreateItemComponent } from './modules/Backlog/components/todo-create-item/todo-create-item.component';
import { ToastsComponent } from './modules/Backlog/components/toasts-component/toasts-component.component';
import { ToDoItemViewComponent } from './modules/Backlog/components/to-do-item-view/to-do-item-view.component';

const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  {path: 'tasks', component: ToDoListComponent,
    children:[{
      path:':id', component: ToDoItemViewComponent
    }]
  },
  {path: '**', redirectTo: ''}
];

@NgModule({
  declarations: [
    AppComponent,
    ToDoListComponent,
    ToDoListItemComponent,
    TodoCreateItemComponent,
    ToastsComponent,
    ToDoItemViewComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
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
export class AppModule { }
