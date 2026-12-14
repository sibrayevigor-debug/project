import { Component, Input } from '@angular/core';
import { Text } from '../../../../services/todo-service/todo-service.service';

@Component({
  selector: 'app-board-component',
  templateUrl: './board-component.component.html',
  styleUrls: ['./board-component.component.scss']
})
export class BoardComponentComponent {
  @Input({ required: true }) item!: Text;

}
