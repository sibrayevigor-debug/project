import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ToDoListComponent } from './components/to-do-list/to-do-list.component';
import { SharedModule } from './modules/shared/shared.module';
import { ToastsComponent } from './components/toasts-component/toasts-component.component';
import { ToDoListItemComponentComponent } from './components/to-do-list-item-component/to-do-list-item-component.component';
import { TodoCreateItemComponent } from './components/todo-create-item/todo-create-item.component';



@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    SharedModule,
    ToastsComponent,
    SharedModule,
    ToDoListComponent,
    ToDoListItemComponentComponent,
    TodoCreateItemComponent,
    ToastsComponent, 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
