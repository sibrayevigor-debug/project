import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TodoServiceService} from '../../services/todo-service/todo-service.service';
import { Item } from '../todo-create-item/todo-create-item.component';

@Component({
  selector: 'app-to-do-item-view',
  templateUrl: './to-do-item-view.component.html',
  styleUrls: ['./to-do-item-view.component.scss']
})
export class ToDoItemViewComponent implements OnInit {
  item?: Item;
  id?: number;

  constructor(
    private route: ActivatedRoute,
    private todoService: TodoServiceService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id'); // тип string | null

      if (idParam !== null) {
        this.todoService.getItemById(idParam).subscribe(data => {
          this.item = data;
        });
      }
    });
  }
}
