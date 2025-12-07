import { Component } from '@angular/core';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {PetSitter} from '../Shared/pet-sitter';
import {SITTERS} from '../Shared/mock-data';

@Component({
  selector: 'app-modify-sitter',
  imports: [
    MatFormFieldModule, MatInputModule, MatSelectModule,ReactiveFormsModule,
  ],
  templateUrl: './modify-sitter.component.html',
  styleUrl: './modify-sitter.component.scss'
})
export class ModifySitterComponent {
  private id:number = 0;

  sitterForm: FormGroup; // this will control the form at HTML file
  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router) {
    // Initialize form
    this.sitterForm = this.fb.group({
      name: ['', [Validators.required]],
      age: ['', [Validators.required, Validators.min(18)]],
      experience: ['', [Validators.required]],
      specialty: ['cat', [Validators.required]],
      // rating: [0, [Validators.required, Validators.max(5)]],
      available: [false],
      photo: ['']
    });

    // Get id
    this.id = Number(route.snapshot.paramMap.get('id'));
  }

  onSubmit(): void {
    const formValue: PetSitter = this.sitterForm.value;
    if(this.id !== 0) {
      // Modify
      let idx = SITTERS.findIndex(s => s.id === this.id);
      SITTERS[idx] = {...formValue, id: SITTERS.length + 1};
    } else {
      // Create
      SITTERS.push({...formValue, id: SITTERS.length + 1})
      console.log('check')
    }

    this.router.navigate(['/'])
  }
}
