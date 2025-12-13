import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrls: ['./add-category.component.css'],
})
export class AddCategoryComponent {
  //1) Import reactive forms module in app.module.ts
  //2) Create form group and form controls FormGroups->FormControl
  //this group will have two form controls name and urlHandle and we will bind this form group in html
  addCategoryFormGroup = new FormGroup({
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    urlHandle: new FormControl<string>('', {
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
    return this.addCategoryFormGroup.controls.urlHandle;
  }

  onSubmit() {
    console.log(this.addCategoryFormGroup.getRawValue());
  }
}
