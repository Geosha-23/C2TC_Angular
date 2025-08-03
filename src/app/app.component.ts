import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule} from  '@angular/common';
import { FormsModule} from '@angular/forms';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CommonModule,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  //Interpolation 
  username:string="Geoshhhh";

  //Two-way data binding
  userInput:string='';

  //Event binding
  sayHello()
  {
    alert('hello, ' +this.username+ '!');
  }

  //Property binding
  onUsernameInput(event: Event):void
  {
    this.username=(event.target as HTMLInputElement).value;
  }
}
