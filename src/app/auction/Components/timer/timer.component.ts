import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { tr } from 'date-fns/locale';
import * as dayjs from 'dayjs';
import * as duration from 'dayjs/plugin/duration';

@Component({
  selector: 'app-timer',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class TimerComponent implements OnChanges  {
  private almostEndTimer:number = 10;
  warningColor: ThemePalette = 'warn';
  changeColor:string = ""
  formatTimeLeft: string = ""
  switch:boolean = true;
  @Input()
  timeLeft:number = 0;
  constructor() {
    dayjs.extend(duration)

  }
  ngOnChanges(changes: SimpleChanges): void {
    this.formatTimeLeft=this.timeLeftConvert();
    if((changes['timeLeft'].currentValue <= this.almostEndTimer) && this.almostEndTimer > 0 ){
      console.log(this.switch)
       this.almostEnd()
    }

  }
  /**
   *  Convertit le temps restant en format HH:mm:ss
   * @returns
   */
  timeLeftConvert(): string {
    return dayjs.duration(this.timeLeft, 'seconds').format('HH:mm:ss')
  }
  /**
   *  Indique que le temps restant est presque écoulé et alterne couleur warning et normal
   */
    almostEnd() {
     this.switch = !this.switch
    }
}
