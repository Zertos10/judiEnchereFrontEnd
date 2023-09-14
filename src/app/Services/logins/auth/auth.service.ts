import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { catchError, tap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class AuthService  {
  private configUrl = 'assets/config.json'
  private url =  ""
  isLoggedIn = false

  constructor(private httpClient:HttpClient,private localstorage:LocalStorageService) {
    httpClient.get(this.configUrl).subscribe((res:any)=>{
      this.url = res.judienchereUrl
    })
  }
  login(email:string,password:string){
    return this.httpClient.post(this.url+'/auth/login',{
      username: email,
      password: password,
    }).pipe(
      tap(data => {
        const stringfly = JSON.stringify(data);
        const token = JSON.parse(stringfly)
        this.localstorage.set('token',token.access_token)
        this.localstorage.set('refreshToken',token.refresh_token)
        this.isLoggedIn = true
        return "success"
      }),
      catchError(err => {
        if(err.status == 401){
          this.isLoggedIn = false
          throw "incorrect"
        }
        else{
          throw err
        }
      })
    )
  }
  refreshToken(){
    this.httpClient.post(this.url+'/auth/refresh-token',{
      refreshToken: this.localstorage.get('refreshToken'),
      token: this.localstorage.get('token')
    }).subscribe((res:any)=>{
      this.localstorage.set('token',res.access_token)
      this.localstorage.set('refreshToken',res.refresh_token)
    })
  }
  logout(){
    this.localstorage.remove('token')
    this.localstorage.remove('refreshToken')
  }
  getAccessToken(){
    return this.localstorage.get('token')
  }
}

