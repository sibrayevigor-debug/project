import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // нужен для Angular Material
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { RouterModule, Routes } from '@angular/router';

import { ToDoListComponent } from './components/to-do-list/to-do-list.component';
import { ToDoListItemComponent } from './components/to-do-list-item-component/to-do-list-item-component.component';
import { TodoCreateItemComponent } from './components/todo-create-item/todo-create-item.component';
import { ToastsComponent } from './components/toasts-component/toasts-component.component';
import { ToDoItemViewComponent } from './components/to-do-item-view/to-do-item-view.component';

import { SharedModule } from '../shared/shared.module';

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
    ToDoListComponent,
    ToDoListItemComponent,
    TodoCreateItemComponent,
    ToastsComponent,
    ToDoItemViewComponent,

  ],
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    FormsModule,
    HttpClientModule,
    MatInputModule,
    MatFormFieldModule,
    SharedModule,
    RouterModule.forRoot(routes)
  ],
  exports: [
    ToDoListComponent,
    ToDoListItemComponent,
    TodoCreateItemComponent,
    ToastsComponent,
    ToDoItemViewComponent,
    RouterModule
  ]
})
export class BacklogModule { }