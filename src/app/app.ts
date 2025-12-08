import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrls: ['./app.css']
})
export class App {

  protected readonly title = signal('AngularProject');

  brandNameTitle: string = "my angular website";

  heromessage: string = "";

  recovemessage(msg: string) {
    this.heromessage = msg;
  }
}
