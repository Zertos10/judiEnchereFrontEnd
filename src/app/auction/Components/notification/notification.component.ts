import { CommonModule } from '@angular/common';
import { Component, ElementRef, Inject, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { NotificationType } from '../../Enums/notification-type';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { ThemePalette } from '@angular/material/core';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css'],
  standalone:true,
  animations: [
    trigger("enterTrigger",[
      transition(':enter', [
        style({ marginLeft : '-100%' }),
        animate('1000ms cubic-bezier(0.22, 1, 0.36, 1)', style({
          marginLeft: 0 })),
      ]),
      transition(':leave', [
        animate('5000ms cubic-bezier(0.22, 1, 0.36, 1)', style({
          marginLeft: '-100%' }))
      ])
    ])

  ],
  imports: [CommonModule],
})
export class NotificationComponent {

  constructor(){
  }
  private _typeNotification = NotificationType.INFORMATION;

  @Input() set  typeNotification(value:NotificationType) {
    this._typeNotification = value;
  }

  @Input()
  data:{
    title:string,
    message:string,
  }={
    title:"Test",
    message:"Message de test",
  }
  sendInformation() {
    console.log("sendData");
  }
  /**
   *  Retourne la couleur de fond en fonction du type de notification
   * @returns
   */
  getContainerColor(){
    switch (this._typeNotification) {
      case NotificationType.INFORMATION:
        return 'notificationContainer-information';
      case NotificationType.WARNING :
        return 'notificationContainer-warning';
      case NotificationType.ERROR :
        return 'notificationContainer-error';
      case NotificationType.SUCCESS :
        return 'notificationContainer-success';
    }
  }
  /**
   *  Retourne la couleur du titre en fonction du type de notification
   * @returns
   */
  getTitleColor(){
    switch (this._typeNotification) {
      case NotificationType.INFORMATION:
        return 'notificationTitle-information';
      case NotificationType.WARNING :
        return 'notificationTitle-warning';
      case NotificationType.ERROR :
        return 'notificationTitle-error';
      case NotificationType.SUCCESS :
        return 'notificationTitle-success';
    }
  }
}
