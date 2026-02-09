import { Component } from '@angular/core';
import { Counter } from './features/counter/counter';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Counter]
})
export class App {

  parentCount = 0;

  updateCount(value: number) {
    this.parentCount = value;
  }
}
