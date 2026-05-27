import { Component, OnInit } from '@angular/core';
import { RecipeListComponent } from './components/recipe-list/recipe-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RecipeListComponent],
  template: `<app-recipe-list></app-recipe-list>`
})
export class AppComponent implements OnInit {
  title = 'assignment3-recipe-app';

  ngOnInit(): void {
    console.log('AppComponent initialized');
  }
}