import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { AddCategoryRequest, CategoryResponse } from '../models/category.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoryServiceService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBaseUrl;

  //signals to track status
  addCategoryStatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  getCategoryStatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  categories = signal<CategoryResponse[]>([]); // ✅ signal for category list

  /*without creating interface model
  addCategory(category: { name: string; urlHandle: string }) {
    this.http.post<void>(`${this.baseUrl}/api/categories`, category);
  }*/
  //with interface model
  addCategory(category: AddCategoryRequest) {
    //this is an observable we need to subscribe to it where we are calling this method and it only calls once we subscribe to it no need to unsubscribe as httpclient handles it internally
    this.addCategoryStatus.set('loading');
    this.http.post<void>(`${this.baseUrl}/api/Categories`, category).subscribe({
      next: () => {
        this.addCategoryStatus.set('success');
      },
      error: () => {
        this.addCategoryStatus.set('error');
      },
    });
  }

  getAllCategories() {
    this.getCategoryStatus.set('loading');

    this.http
      .get<CategoryResponse[]>(`${this.baseUrl}/api/Categories`)
      .subscribe({
        next: (data) => {
          this.categories.set(data); // ✅ store fetched categories
          this.getCategoryStatus.set('success');
        },
        error: () => {
          this.getCategoryStatus.set('error');
        },
      });

    return this.categories; // ✅ return signal so component can call categories()
  }
}
