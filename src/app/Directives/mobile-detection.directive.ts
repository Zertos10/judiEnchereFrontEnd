import { Directive, OnInit } from '@angular/core';
import { DeviceDetectorService } from 'ngx-device-detector';

@Directive({
  selector: '[appMobileDetection]'
})
export class MobileDetectionDirective implements OnInit {
  isMobile = false;
  constructor(private deviceDetector:DeviceDetectorService) { }
  ngOnInit(): void {
    if(this.deviceDetector.isMobile()){
      this.isMobile = true
    }

  }


}
