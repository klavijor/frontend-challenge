import { Component, signal } from '@angular/core';
import { Button, Card } from 'ui-library';

@Component({
  selector: 'app-root',
  imports: [Button, Card],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  // Estado del botón
  isFollowing = signal(false);

  // Estado de carga
  isLoading = signal(false);

  // Función para alternar el estado
  toggleFollow(): void {
    this.isLoading.set(true);

    setTimeout(() => {
      this.isFollowing.update(value => !value);
      this.isLoading.set(false);
    }, 1500);
  }
}
