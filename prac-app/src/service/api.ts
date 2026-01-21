import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Insurance } from '../Interface/insurance';

@Injectable({
  providedIn: 'root',
})

export class Api {
  constructor(private http:HttpClient){}

  getData(){
  return this.http.get('https://mock-api-u9du.onrender.com/accounts');
  }

  getDataById(id:number){
 return this.http.get(`https://mock-api-u9du.onrender.com/accounts/${id}`);
  }

  pushData(ins:Insurance){
    return this.http.post('https://mock-api-u9du.onrender.com/accounts',ins);
  }

  deleteData(id:number){
    return this.http.delete(`https://mock-api-u9du.onrender.com/accounts/${id}`)
  }

  updateData(id:number,ins:Insurance){
    return this.http.put(`https://mock-api-u9du.onrender.com/accounts/${id}`,ins);
  }
   
  


}
