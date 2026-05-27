import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecipeService } from '../../services/recipe.service';
import { RecipeModel } from '../../models/recipe.model';
import { RecipeComponent } from '../recipe/recipe.component';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, RecipeComponent],
  template: `
    <div class="container py-4">
      <h1 class="fw-bold">Recipe Collection</h1>
      <p class="text-muted" *ngIf="!isLoading && !errorMessage">
        Showing {{ recipes.length }} recipes
      </p>
      <div class="row" *ngIf="isLoading">
        <div class="col text-center py-5">
          <div class="spinner-border text-primary" role="status"></div>
          <p class="mt-3 text-muted">Fetching recipes from API...</p>
        </div>
      </div>
      <div class="alert alert-danger" *ngIf="errorMessage">{{ errorMessage }}</div>
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4"
        *ngIf="!isLoading && !errorMessage">
        <div class="col" *ngFor="let recipe of recipes">
          <app-recipe [recipe]="recipe"></app-recipe>
        </div>
      </div>
    </div>
  `
})
export class RecipeListComponent implements OnInit {
  recipes: RecipeModel[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(private recipeService: RecipeService, private cdr: ChangeDetectorRef) {
    console.log('RecipeListComponent initialized');
  }

  ngOnInit(): void {
    console.log('Calling recipeService.getRecipes()...');
    this.recipeService.getRecipes().subscribe({
      next: (data: RecipeModel[]) => {
        console.log('Recipes loaded:', data.length);
        this.recipes = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('GET call failed:', err);
        this.errorMessage = 'Failed to load recipes.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }
}