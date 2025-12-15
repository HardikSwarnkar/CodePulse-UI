import { Component, inject } from '@angular/core';
import { CategoryServiceService } from '../services/category-service.service';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css'],
})
export class CategoryListComponent {
  private categoryService = inject(CategoryServiceService);

  // Get categories signal
  categories = this.categoryService.getAllCategories();

  // Loading / error helpers
  isLoading = () => this.categoryService.getCategoryStatus() === 'loading';
  isError = () => this.categoryService.getCategoryStatus() === 'error';
}
