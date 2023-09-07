import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {MatInputModule} from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { FormControl,ReactiveFormsModule,FormGroup, Validators} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LoginsService } from '../Services/logins/logins.service';

@Component({
  selector: 'app-logins',
  templateUrl: './logins.component.html',
  styleUrls: ['./logins.component.css'],
  standalone:true,
  imports: [
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    CommonModule,
    ReactiveFormsModule]
})
/**
 * LoginsComponent : component that contains the login form
 * @constructor
 * @param {HttpClient} _http - the http client
 * @param {Router} router - the router
 * @param {LoginsService} loginService - the login service
 */
export class LoginsComponent {
  hide =true
  error = {
    empty : false,
    incorrect : false
  }

  constructor(private _http: HttpClient, private router: Router,private loginService:LoginsService) { }
  loginForm = new FormGroup({
    email: new FormControl('',[Validators.required,Validators.email,Validators.nullValidator]),
    password: new FormControl('',[Validators.required,Validators.nullValidator])
  });



  // submitLog(data: any){
  //   let obj = {
  //     username: data.login,
  //     password: data.passwordLog
  //   }
  //   this._http.post('http://localhost:3000/auth/login',obj).subscribe((res:any)=>{
  //     if(res.access_token){
  //       console.log(res);
  //       localStorage.setItem('token',res.access_token);
  //       localStorage.setItem('refreshtoken',res.refresh_token);
  //       this.router.navigate(['/home']);
  //     }

  //   });
  //  console.log(data);
  // }

  /**
   * submitLogin : check if the form is valid and if the fields are not empty
   * if the form is valid, send the data to the loginService
   * if the form is not valid, check if the fields are empty and display an error message
   */
  submitLogin(){
    if(this.loginForm.valid){
      console.log("valid")
      this.error = {
        empty : false,
        incorrect : false
      }
    }
    else{
      console.log("invalid")
      const controls = this.loginForm.controls
      if((controls.email.value == "" || controls.email.value == null) || (controls.password.value == "" || controls.password.value == null)){
        console.log("empty")
        this.error = {
          empty : true,
          incorrect : false
        }
      }
    }

  }


}
