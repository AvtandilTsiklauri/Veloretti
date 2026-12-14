import { Component, signal, HostListener, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly menuOpen = signal(false);
  protected readonly isSignedIn = this.auth.isSignedIn;
  protected readonly username = this.auth.username;

  protected readonly leftBikeIndex = signal(0);
  protected readonly rightBikeIndex = signal(1);

  protected readonly bikeImages = [
    '/images/homepage/image-6.png',
    '/images/homepage/image-7.png',
  ];

  protected readonly leftColorIndex = signal(0);
  protected readonly rightColorIndex = signal(0);

  protected readonly openFaqIndex = signal<number | null>(0);

  toggleProfileMenu() {
    this.menuOpen.update(value => !value);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;

    if (!target.closest('.profile-container')) {
      this.menuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey() {
    this.menuOpen.set(false);
  }

  closeProfileMenu() {
    this.menuOpen.set(false);
  }

  logoutUser() {
    this.auth.logout();
    this.closeProfileMenu();
    this.router.navigate(['/']);
  }

  toggleLeftBike() {
    this.leftBikeIndex.update(i => (i === 0 ? 1 : 0));
  }

  toggleRightBike() {
    this.rightBikeIndex.update(i => (i === 0 ? 1 : 0));
  }

  selectLeftColor(index: number) {
    this.leftColorIndex.set(index);
  }

  selectRightColor(index: number) {
    this.rightColorIndex.set(index);
  }

  toggleFaq(index: number) {
    this.openFaqIndex.update(current => (current === index ? null : index));
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}