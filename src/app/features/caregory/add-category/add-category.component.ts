import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrls: ['./add-category.component.css'],
})
export class AddCategoryComponent {
  //1) Import reactive forms module in app.module.ts
  //2) Create form group and form controls FormGroups->FormControl
  //this group will have two form controls name and urlHandle and we will bind this form group in html
  addCategoryForm = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true }),
    urlHandle: new FormControl<string>('', { nonNullable: true }),
  });

  onSubmit() {
    console.log(this.addCategoryForm.getRawValue());
  }
}
