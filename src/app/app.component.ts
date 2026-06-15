import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'ONTask4';








  OnSubmit(one:NgForm){
    if(one.valid){
      console.log(one.value);

      alert('your form is Submit Successfully!!')

      one.reset()
      
    }
    
  }
}
