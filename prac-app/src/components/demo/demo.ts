import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { Students } from '../../Interface/students';

@Component({
  selector: 'app-demo',
  imports: [FormsModule],
  templateUrl: './demo.html',
  styleUrl: './demo.css',
})
export class Demo {
  isShow:boolean=false;

  isDisable:boolean=false;

 show(){
   this.isShow=true;
   this.isDisable=false;
}

hide(){
    this.isShow=false;
    this.isDisable=true;
  }
  students:Students[]=[
    {
      name:'anand',
      dept:'it',
      roll:'22071a1217',
      semister:8
  },
   {
      name:'rohith',
      dept:'it',
      roll:'22071a1202',
      semister:8
  },
 
]
 
}
