// import { Component } from '@angular/core';
// import { FormGroup, FormControl } from '@angular/forms';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';


// @Component({
//   selector: 'app-login',
//   imports: [],
//   templateUrl: './login.html',
//   styleUrl: './login.css',
// })
// export class Login {
//     loginForm: FormGroup;
//   isLoading = false;
//   constructor(private fb: FormBuilder, private router: Router) {
//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]]
//     });
//   }
//   onSubmit() {
//     if (this.loginForm.valid) {
//       this.isLoading = true;
//       // Simulate login API call (replace with real service)
//       setTimeout(() => {
//         console.log('Login successful:', this.loginForm.value);
//         this.isLoading = false;
//         // Navigate to dashboard or home
//         this.router.navigate(['/dashboard']);
//       }, 2000);
//     }
//   }


// }
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,  // Assuming it's standalone
  imports: [ReactiveFormsModule],  // <-- Add this array
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  loginForm: FormGroup;
  isLoading = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;

      // Simulate login API call
      setTimeout(() => {
        console.log('Login successful:', this.loginForm.value);
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      }, 2000);
    }
  }
}

