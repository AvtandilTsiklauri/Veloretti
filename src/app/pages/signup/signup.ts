import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-signup',
  imports: [RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly errorMessage = signal('');

  onSubmit(event: Event) {
    event.preventDefault();

    if (!this.name().trim() || !this.email().trim() || this.password().length < 4) {
      this.errorMessage.set('Please fill in all fields (password min. 4 characters).');
      return;
    }

    const result = this.auth.signup(this.name(), this.email(), this.password());

    if (!result.ok) {
      this.errorMessage.set(result.message);
      return;
    }

    this.router.navigate(['/']);
  }
}