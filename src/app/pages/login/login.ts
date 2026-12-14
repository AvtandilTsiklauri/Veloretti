import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly errorMessage = signal('');

  onSubmit(event: Event) {
    event.preventDefault();

    const result = this.auth.login(this.email(), this.password());

    if (!result.ok) {
      this.errorMessage.set(result.message);
      return;
    }

    this.router.navigate(['/']);
  }
}