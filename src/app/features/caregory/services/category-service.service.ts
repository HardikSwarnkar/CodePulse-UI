import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { AddCategoryRequest } from '../models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryServiceService {
  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7030';

  addCategoryStatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');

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
}
