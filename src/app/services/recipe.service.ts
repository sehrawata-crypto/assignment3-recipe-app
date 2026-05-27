import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { RecipeModel } from '../models/recipe.model';
import { GetRecipesResponseModel } from '../models/get-recipes-response.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private recipesUrl = `${environment.apiUrl}/recipes`;

  constructor(private http: HttpClient) {
    console.log('RecipeService initialized. API URL:', this.recipesUrl);
  }

  getRecipes(): Observable<RecipeModel[]> {
    console.log('Making GET call to:', this.recipesUrl);
    return this.http.get<GetRecipesResponseModel>(this.recipesUrl).pipe(
      map((response: GetRecipesResponseModel) => {
        console.log('GET call successful. Recipes received:', response.recipes.length);
        return response.recipes;
      }),
      catchError((error) => {
        console.error('GET call failed:', error);
        return throwError(() => error);
      })
    );
  }

  getRecipesResponse(): Observable<GetRecipesResponseModel> {
    return this.http.get<GetRecipesResponseModel>(this.recipesUrl);
  }
}