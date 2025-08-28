import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DropdownComponent } from './dropdown/dropdown.component';
import { FruitboxComponent } from './fruitbox/fruitbox.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FruitboxComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'tradinging-desessh';

  fruits = [
    'Apple', 'Banana', 'Blueberry', 'Boysenberry',
    'Cherry', 'Cranberry', 'Durian', 'Eggplant',
    'Fig', 'Grape', 'Guava', 'Huckleberry'
  ];
}
