import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { BoardComponent } from './components/board/board.component';
import { BoardComponentComponent } from './components/board-component/board-component.component'

const routes: Routes = [
  { path: '', component: BoardComponent }
];


@NgModule({
  declarations: [  
    BoardComponent, 
    BoardComponentComponent  
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    
  ]
})
export class BoardModule { }