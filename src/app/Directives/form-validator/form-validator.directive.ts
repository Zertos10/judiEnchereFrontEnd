import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator, ValidatorFn } from '@angular/forms';


@Directive({
  selector: '[appFormValidator]',
  providers: [{provide: NG_VALIDATORS, useExisting: FormValidatorDirective, multi: true}]
})
/**
 * FormValidatorDirective : directive that contains the form validator
 */
export class FormValidatorDirective implements Validator {

  validate(control: AbstractControl<any, any>): ValidationErrors | null {
    return comparePasswordValidator(control);
  }
  registerOnValidatorChange?(fn: () => void): void {
  }

}
export const comparePasswordValidator : ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const password = control.get('password');
  const passwordConfirm = control.get('passwordConfirm');
  if((password?.valid && passwordConfirm?.valid) && ((password.touched || passwordConfirm.touched) && (password.dirty || passwordConfirm.dirty))){
    if(control.get('password')?.value !== control.get('passwordConfirm')?.value){
      console.log('passwords dont match')
      return {'passwordsDontMatchs':true}
    }
    else{
      console.log('passwords match')
      return null;
    }
  }
  return {'notValid':true}
}
