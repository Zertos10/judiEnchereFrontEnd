import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserRegister } from 'src/app/Interfaces/user';
import { AppService } from '../app.service';

@Injectable({
  providedIn: 'root',

})
/**
 * Service to register a user
 */
export class RegisterService {
  url = ""
  constructor(private https:HttpClient,private app:AppService) {
    this.https.get('assets/config.json').subscribe((res:any)=>{
      this.url = res.judienchereUrl
    })
   }
   async registerUser(user:UserRegister,passwordRepeat:string):Promise<string>{
     return new Promise((resolve,reject)=>{
      if(this.checkEmail(user.email) && this.checkPassword(user.password,passwordRepeat)){
      console.log(user)
      if(this.checkEmail(user.email)){
        if(!this.checkPassword(user.password,passwordRepeat)){
          reject('check if the password fields are the same')
        }
        this.sendRegister(user).subscribe({
          next: (res)=>{resolve(res)},
          error: (err)=>{reject(err)},
          complete: ()=>{resolve('register success')}
        })
      }else{
        reject('email format invalid')
      }
    }
    })
  }
    /**
     *  Check if the password is same than the passwordConfirm field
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
     *  Check if the email format is valid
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
    /**
     *  Send the register request to the server
     * @param user
     */
    private sendRegister(user:UserRegister):Observable<any>{
      console.log(user)
      return this.https.post(this.url+'/users/',{
        email: user.email,
        password: user.password,
        firstName: user.firstName,
        lastName: user.lastName,
      })
    }

}
