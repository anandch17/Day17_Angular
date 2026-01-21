import { Component } from '@angular/core';
import { Api } from '../../service/api';
import { FormsModule } from '@angular/forms';
import { Insurance } from '../../Interface/insurance';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-insurance-detials',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './insurance-detials.html',
  styleUrl: './insurance-detials.css',
})
export class InsuranceDetials {
  isEdit:boolean=false;
  insurances: Insurance[] = [];
  insurance:Insurance={
id:0,
name:'',
email:'',
address:{
  city:''
}
  }

  constructor(private api: Api,private cdr:ChangeDetectorRef) {}

  ngOnInit(): void {
    this.getData();
  }

getData(){
   this.api.getData().subscribe((ins:any) => {
  this.insurances = [...ins];
  this.cdr.detectChanges();
});
}
addInsurance(ins:Insurance){
  this.api.pushData(ins).subscribe(()=>{
    this.getData();
    this.resetForm();

    this.cdr.detectChanges();
  });
}
deleteInsurance(id:number){
  this.api.deleteData(id).subscribe(()=>{
    this.insurances = this.insurances.filter(ins => ins.id !== id);
    

    this.cdr.detectChanges();
  })
}

resetForm(){
  this.isEdit = false;
  this.insurance = {
    id: 0,
    name: '',
    email: '',
    address: { city: '' }
  };
  
}

editInsurance(ins:Insurance){
  this.insurance={...ins,address:{...ins.address}};
  this.isEdit=true;
}

updateInsurance(){
  if (!this.insurance.id) {
    console.error('Invalid ID for update');
    return;
  }
  this.api.updateData(this.insurance.id,this.insurance).subscribe(()=>{
    this.insurances=this.insurances.map(ins=>ins.id===this.insurance.id?{...this.insurance,address: { ...this.insurance.address }}:ins);
    this.resetForm();

    this.cdr.detectChanges();
  });
}


}
