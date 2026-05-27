import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecipeModel } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card h-100 shadow-sm" *ngIf="recipe">
      <img [src]="recipe.image" [alt]="recipe.name" class="card-img-top recipe-img" />
      <div class="card-body d-flex flex-column">
        <h5 class="card-title fw-bold">{{ recipe.name }}</h5>
        <div class="mb-2">
          <span class="badge bg-primary me-1">{{ recipe.cuisine }}</span>
          <span class="badge me-1" [ngClass]="getDifficultyBadgeClass()">{{ recipe.difficulty }}</span>
        </div>
        <p class="card-text mb-1">
          <span class="text-warning">■</span>
          <strong>{{ recipe.rating }}</strong>
          <span class="text-muted ms-1">({{ recipe.reviewCount }} reviews)</span>
        </p>
        <div class="recipe-meta mb-2">
          <span>Prep: {{ recipe.prepTimeMinutes }} min</span>
          <span>Cook: {{ recipe.cookTimeMinutes }} min</span>
          <span>Serves: {{ recipe.servings }}</span>
        </div>
        <div class="mt-auto">
          <span class="badge bg-secondary me-1 mb-1" *ngFor="let tag of recipe.tags">{{ tag }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .recipe-img { height: 200px; object-fit: cover; }
    .recipe-meta { font-size: 0.8rem; color: #555; }
  `]
})
export class RecipeComponent implements OnInit {
  @Input() recipe!: RecipeModel;

  ngOnInit(): void {
    console.log('RecipeComponent: Rendering card for:', this.recipe.name);
  }

  getDifficultyBadgeClass(): string {
    switch (this.recipe.difficulty.toLowerCase()) {
      case 'easy': return 'bg-success';
      case 'medium': return 'bg-warning text-dark';
      case 'hard': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}