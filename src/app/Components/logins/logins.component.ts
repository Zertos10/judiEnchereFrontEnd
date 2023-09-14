import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import {MatInputModule} from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { FormControl,ReactiveFormsModule,FormGroup, Validators} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AuthService } from '../../Services/logins/auth/auth.service';
import { ErrorsLogin } from '../../Enums/errors';

@Component({
  selector: 'app-logins',
  templateUrl: './logins.component.html',
  styleUrls: ['./logins.component.css'],
  standalone:true,
  imports: [
    RouterModule,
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
export class LoginsComponent implements OnInit{
  hide =true
  error = {
    empty : false,
    incorrect : false,
    other : false
  }
  errorType:ErrorsLogin = ErrorsLogin.OK

  constructor(private router: Router,private authService:AuthService) { }

  loginForm = new FormGroup({
    email: new FormControl('',[Validators.required,Validators.email,Validators.nullValidator]),
    password: new FormControl('',[Validators.required,Validators.nullValidator])
  });
  isLogged(){
    return this.authService.isLoggedIn
  }
  ngOnInit(): void {
  }
  submitLogin(){
    if(this.loginForm.valid){
      this.authService.login(this.loginForm.controls.email.value ?? '',this.loginForm.controls.password.value ?? '')
      .subscribe((res:any)=>{
        if(res == "success"){
          this.errorType = ErrorsLogin.OK
        }
        else if(res == "incorrect"){
          this.errorType = ErrorsLogin.INCORRECT
        }
        else{
          this.errorType = ErrorsLogin.OTHER
        }
      })
    }
    else{
      const controls = this.loginForm.controls
      if((controls.email.value == "" || controls.email.value == null) || (controls.password.value == "" || controls.password.value == null)){
        this.errorType = ErrorsLogin.EMPTY
      }
    }

  }


}
