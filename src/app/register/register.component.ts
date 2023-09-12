import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RegisterService } from '../Services/logins/register.service';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/compiler';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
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
      country: new FormControl('',[Validators.nullValidator]),
      termsAndConditions: new FormControl(false,[Validators.requiredTrue])
    }),
  })
  passwordField = this.registerForm.controls.passwordField as FormGroup;

  ngOnInit(): void {

  }
  submitRegister(){
    if(this.registerForm.valid){
      const e= this.registerService.registerUser({
        lastName: this.registerForm.controls.lastName.value ?? '',
        firstName: this.registerForm.controls.firstName.value ?? '',
        email: this.registerForm.controls.email.value ?? '',
        password: this.registerForm.controls.passwordField.value.password ?? '',
        deliveryAddress: {
          street: this.registerForm.controls.deliveryAddress.value.street ?? '',
          city: this.registerForm.controls.deliveryAddress.value.city ?? '',
          zipCode: this.registerForm.controls.deliveryAddress.value.zipCode ?? '',
          country: this.registerForm.controls.deliveryAddress.value.country ?? ''
        },
        termsAndCondition : this.registerForm.controls.deliveryAddress.controls.termsAndConditions.value ?? false
      },this.registerForm.controls.passwordField.value.passwordConfirm ?? '')
      .then((res:string)=>{
        
        console.log(res)
      }).catch((err:string)=>{  console.error(err)})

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
       return controlForm.hasError(errorName) && (controlForm.invalid || controlForm.touched);
      }
      else if(controlForm && !invalid && !touched){
        return controlForm.hasError(errorName);
      }
      else{
       return false
      }
     }

}
