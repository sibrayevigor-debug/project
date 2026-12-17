import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TodoApiService, Text} from '../../../../services/to-do-api-service/to-do-api-service.service';

@Component({
  selector: 'app-to-do-item-view',
  templateUrl: './to-do-item-view.component.html',
  styleUrls: ['./to-do-item-view.component.scss']
})
export class ToDoItemViewComponent implements OnInit {
  item?: Text; // Меняем Item на Text

  constructor(
    private route: ActivatedRoute,
    private todoService: TodoApiService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id'); // тип string | null

      if (id !== null) {
        this.todoService.getItemById(id).subscribe(data => {
          this.item = data;
        });
      }
    });
  }
}
