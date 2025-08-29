import { Component, model, ModelSignal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, DialogModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('overlay-components');
  protected readonly isDialogVisible: ModelSignal<boolean> = model<boolean>(false);

  protected showDialog() {
    this.isDialogVisible.set(true);
  }
}
