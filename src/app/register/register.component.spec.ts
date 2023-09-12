import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RegisterComponent } from './register.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppModule } from '../app.module';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, ReactiveFormsModule, HttpClientTestingModule, AppModule],
      declarations: [RegisterComponent],
      providers: [],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  describe('each fields form should be invalid', () => {
    describe('account data fields validity', () => {
      it('last name field validity', () => {
        let lastName = component.registerForm.controls['lastName'];
        expect(lastName.valid).toBeFalsy();
      });
      it('first name field validity', () => {
        let firstName = component.registerForm.controls['firstName'];
        expect(firstName.valid).toBeFalsy();
      });
      describe('email field validity', () => {
        let email = component.registerForm.controls['email'];
        it('email field should be required', () => {
          email.setValue('');
          expect(email.hasError('required')).toBeTruthy();
        });
        it('email value is minimum to 6 characters', () => {
          email.setValue('a'.repeat(5));
          expect(email.hasError('minlength')).toBeTruthy();
        });
        it('email value format is invalid', () => {
          email.setValue('test');
          expect(email.hasError('email')).toBeTruthy();
        });
      });
      describe('password fields validity', () => {
        it('password field validity', () => {
          let password = component.registerForm.controls['passwordField'].controls['password'];
          expect(password.valid).toBeFalsy();
        });
        it('password confirm field validity', () => {
          let passwordConfirm = component.registerForm.controls['passwordField'].controls['passwordConfirm'];
          expect(passwordConfirm.valid).toBeFalsy();
        });
        it('terms and conditions field validity', () => {
          let termsAndConditions = component.registerForm.controls['deliveryAddress'].controls['termsAndConditions'];
          expect(termsAndConditions.valid).toBeFalsy();
        });
      });
    });

    describe('delivery address fields validity', () => {
      it('street field validity', () => {
        let street = component.registerForm.controls['deliveryAddress'].controls['street'];
        expect(street.valid).toBeTruthy();
      });
      it('city field validity', () => {
        let city = component.registerForm.controls['deliveryAddress'].controls['city'];
        expect(city.valid).toBeTruthy();
      });
      it('zip code field validity', () => {
        let zipCode = component.registerForm.controls['deliveryAddress'].controls['zipCode'];
        expect(zipCode.valid).toBeTruthy();
      });
      it('country field validity', () => {
        let country = component.registerForm.controls['deliveryAddress'].controls['country'];
        expect(country.valid).toBeTruthy();
      });
    });
  });
});
