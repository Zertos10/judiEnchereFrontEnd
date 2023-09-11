import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FormValidatorDirective } from '../form-validator.directive';
import { RegisterService } from '../Services/logins/register.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  constructor(private registerService:RegisterService) { }

  hidePasswordFields = {
    password: true,
    passwordConfirm: true
  }
  registerForm = new FormGroup({
    lastName: new FormControl('',[Validators.required,Validators.nullValidator]),
    firstName: new FormControl('',[Validators.required,Validators.nullValidator]),
    email: new FormControl('',[Validators.required,Validators.email,Validators.nullValidator]),
    passwordField : new FormGroup({
      password: new FormControl('',[Validators.required,Validators.nullValidator,Validators.minLength(8)]),
      passwordConfirm: new FormControl('',[Validators.required,Validators.nullValidator]),
    }),
    deliveryAddress: new FormGroup({
      street: new FormControl('',[Validators.nullValidator]),
      city: new FormControl('',[Validators.nullValidator]),
      zipCode: new FormControl('',[Validators.nullValidator]),
      country: new FormControl('',[Validators.nullValidator])
    })
  })
  passwordField = this.registerForm.controls.passwordField as FormGroup;

  ngOnInit(): void {

  }
  submitRegister(){
    console.log(this.registerForm.controls.passwordField.value)
   }

   hasTouched(controlName:string):boolean{
    let controlForm=this.registerForm.get(controlName)
    if(controlForm){
     return controlForm.touched;
    }
    else{
     return false
    }
   }
   hasInvalid(controlName:string):boolean{
    let controlForm=this.registerForm.get(controlName)
    if(controlForm){
     return controlForm.invalid;
    }
    else{
     return false
    }
   }
   /**
    *  hasDirty : check if the control has been modified
    * @param controlName
    * @returns
    */
   hasDirty(controlName:string):boolean{
    let controlForm=this.registerForm.get(controlName)
    if(controlForm){
     return controlForm.dirty;
    }
    else{
     return false
    }
   }

    hasError(controlName:string,errorName:string,invalid:boolean=true,touched:boolean=true):boolean{
      let controlForm=this.registerForm.get(controlName)
      if(controlForm && (invalid || touched)){
       return controlForm.hasError(errorName) && (this.hasInvalid(controlName) || this.hasTouched(controlName));
      }
      else if(controlForm && !invalid && !touched){
        return controlForm.hasError(errorName);
      }
      else{
       return false
      }
     }

}
