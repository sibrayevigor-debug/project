import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ToDoListComponent } from './components/to-do-list/to-do-list.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ButtonComponentComponent } from './componets/button-component/button-component.component';


@NgModule({
  declarations: [
    AppComponent,
    ButtonComponentComponent,
    
  ],
  imports: [
    BrowserModule,
    ToDoListComponent,
    MatFormFieldModule,
    MatInputModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
