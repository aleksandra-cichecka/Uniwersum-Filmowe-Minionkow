import { Component, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service'; 

@Component({
  selector: 'app-logowanie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './logowanie.html',
  styleUrl: './logowanie.css',
})
export class LogowanieComponent {
  private authService = inject(AuthService);

  zalogowano = output<void>();

  username = '';
  password = '';
  errorMessage = '';

  onSubmit() {
    this.errorMessage = '';
    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.username = '';
        this.password = '';
        this.zalogowano.emit();
      },
      error: (err) => {
        this.errorMessage = err.error?.detail || 'Błędny login lub hasło';
      },
    });
  }
}
