import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Message } from '@core/error-network/components/message/message';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Message],
  templateUrl: './app.html',
  styleUrl: './app.css',
  schemas: []
})
export class App {
  protected title = 'foro-hud';
}
