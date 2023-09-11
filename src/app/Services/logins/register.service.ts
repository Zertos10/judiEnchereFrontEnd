import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserRegister } from 'src/app/Interface/user';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  constructor(private https:HttpClient) {

   }
    registerUser(user:UserRegister):boolean{
      throw new Error("Method not implemented.");
    }
    private checkForm(user:UserRegister):boolean{
      throw new Error("Method not implemented.");
    }
    /**
     *  Check if the password is valid
     * @param password
     * @param passwordConfirm
     * @returns
     */
    private checkPassword(password:string, passwordConfirm:string):boolean{
       if(password.length < 8 && password.length > 100){
          return false
       }
       else if(password != passwordConfirm){
          return false
        }
        else{
          return true
        }
    }
    /**
     *  Check if the email is valid
     * @param email
     * @returns
     */
    private checkEmail(email:string):boolean{
      const regex = new RegExp('^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$')
      if(!regex.test(email)){
        return false
      }
      return true
    }
    private sendRegister(user:any):boolean{
      throw new Error("Method not implemented.");
    }

}
