import { Component, effect, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AddCategoryRequest } from '../models/category.model';
import { CategoryServiceService } from '../services/category-service.service';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrls: ['./add-category.component.css'],
})
export class AddCategoryComponent {
  constructor() {
    effect(() => {
      if (this.categoryService.addCategoryStatus() === 'success') {
        console.log('Category added successfully');
      }
      if (this.categoryService.addCategoryStatus() === 'error') {
        console.error('Error adding category');
      }
    });
  }
  private categoryService = inject(CategoryServiceService);

  //1) Import reactive forms module in app.module.ts
  //2) Create form group and form controls FormGroups->FormControl
  //this group will have two form controls name and urlHandle and we will bind this form group in html
  addCategoryFormGroup = new FormGroup({
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    urlHandles: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)],
    }),
  });
  //Now the validation is added we need to show the validation errors in html so adding 2 getter methods
  get nameFormControl() {
    //return this.addCategoryFormGroup.get('name');
    //this is type safe version of above line, in case name is changed
    return this.addCategoryFormGroup.controls.name;
  }

  get urlHandleFormControl() {
    //return this.addCategoryFormGroup.get('urlHandle');
    //this is type safe version of above line
    return this.addCategoryFormGroup.controls.urlHandles;
  }

  onSubmit() {
    const addCategoryFormValue = this.addCategoryFormGroup.getRawValue();

    const addCategoryRequestDto: AddCategoryRequest = {
      name: addCategoryFormValue.name,
      urlHandles: addCategoryFormValue.urlHandles,
    };
    this.categoryService.addCategory(addCategoryRequestDto);
  }
}
