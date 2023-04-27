import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-logins',
  templateUrl: './logins.component.html',
  styleUrls: ['./logins.component.css']
})
export class LoginsComponent {

  constructor(private _http: HttpClient) { }

  submitLog(data: any){
    let obj = {
      username: data.login,
      password: data.passwordLog
    }
    this._http.post('http://localhost:3000/auth/login',obj).subscribe((res:any)=>{
      console.log(res);
      localStorage.setItem('token',res.access_token);
      localStorage.setItem('refreshtoken',res.refresh_token);

    });
   console.log(data);
     
  }


}
