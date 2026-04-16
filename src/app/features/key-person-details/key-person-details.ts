import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-key-person-details',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatRadioModule,
    MatExpansionModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './key-person-details.html',
  styleUrls: ['./key-person-details.css']
})
export class KeyPersonDetailsComponent implements OnInit {
  keyPersonForm!: FormGroup;
  partner: any = null;

  @ViewChild('accordion') accordion: any;

  constructor(private fb: FormBuilder, private router: Router) {

  }

  ngOnInit() {
    this.addKeyPersonDetails();
    this.setupAdminAddressSync();
    this.setupFactorySync();
    this.addPartner();
  }

  onFactorySameChange(isSame: boolean) {
    debugger
    const factoryAddresses = this.keyPersonForm.get('factoryAddresses') as FormArray;
    if (isSame) {
      while (factoryAddresses.length) {
        factoryAddresses.removeAt(0);
        this.keyPersonForm.get('isFactorySame')?.setValue(true, { emitEvent: false });
      }
    } else {
      if (factoryAddresses.length === 0) {
        this.addFactoryAddress();
      }
    }
  }

  setupFactorySync() {
    debugger
    this.keyPersonForm.get('isFactorySame')?.valueChanges.subscribe(isSame => {
      const factories = this.factoryAddresses;

      if (isSame) {
        factories.clear();
      } else if (factories.length === 0) {
        this.addFactoryAddress();
      }
    });
  }

  addKeyPersonDetails() {
    debugger
    this.keyPersonForm = this.fb.group({
      businessDetails: this.fb.group({
        industry: ['', Validators.required],
        subIndustry: ['', Validators.required],
        constitution: [{ value: 'Partnership Limited Liability', disabled: true }],
        activity: ['', Validators.required],
        existingBanking: [false, Validators.required]
      }),
      registeredAddress: this.fb.group({
        line1: ['103,WAGHAWADI ROAD,WAGHAWADI ROAD,', Validators.required],
        line2: [''],
        pincode: ['364001', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
        country: ['India'],
        state: ['Gujarat'],
        city: ['BHAVNAGAR.'],
        district: [{ value: 'Bhavnagar', disabled: true }],
        email: ['test@gmail.com', [Validators.required, Validators.email]],
        phone: ['33343435', Validators.required]
      }),
      factoryAddresses: this.fb.array([]),
      isFactorySame: [false],
      adminAddress: this.fb.group({
        isSameAsRegistered: [false],
        address: this.createAddress()
      }),
      //  partners: this.fb.array([]),
      guarantorDetails: this.fb.group({
        offerGuarantee: [false]
      })
    });
  }

  createAddress(): FormGroup {
    return this.fb.group({
      line1: ['', Validators.required],
      line2: [''],
      pincode: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
      country: ['India'],
      state: ['', Validators.required],
      city: ['', Validators.required],
      district: ['']
    });
  }

  setupAdminAddressSync() {
    const admin = this.keyPersonForm.get('adminAddress') as FormGroup;
    const registered = this.keyPersonForm.get('registeredAddress');

    const syncAddress = (isSame: boolean) => {
      const address = admin.get('address');

      if (isSame) {
        const { line1, line2, pincode, country, state, city, district } = registered?.value;

        address?.patchValue({ line1, line2, pincode, country, state, city, district });
        address?.disable();
      } else {
        address?.reset();
        address?.enable();
      }
    };

    syncAddress(admin.get('isSameAsRegistered')?.value);

    admin.get('isSameAsRegistered')?.valueChanges.subscribe(syncAddress);
  }

  setupPartnerSync(partner: FormGroup) {
    partner.get('isBusinessSameAsRegistered')?.valueChanges.subscribe(val => {
      const address = partner.get('businessAddress');

      if (val) {
        address?.patchValue(this.keyPersonForm.get('registeredAddress')?.value);
        address?.disable();
      } else {
        address?.enable();

        address?.get('line1')?.setValidators(Validators.required);
        address?.get('city')?.setValidators(Validators.required);
        address?.get('state')?.setValidators(Validators.required);

        address?.updateValueAndValidity();
      }
    });
  }

  get factoryAddresses() {
    return this.keyPersonForm.get('factoryAddresses') as FormArray;
  }

  isInvalid(control: any): boolean {
    return control && control.invalid && (control.touched || control.dirty);
  }

  addFactoryAddress() {
    const factory = this.fb.group({
      line1: ['', Validators.required],
      line2: [''],
      pincode: ['', Validators.required],
      country: ['India'],
      state: ['Gujarat'],
      city: ['BHAVNAGAR.'],
      district: ['Bhavnagar'],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required]
    });
    this.factoryAddresses.push(factory);
  }

  removeFactoryAddress(index: number) {
    this.factoryAddresses.removeAt(index);
  }

  findInvalidControls(form: FormGroup | FormArray, path: string = '') {
    Object.keys(form.controls).forEach(field => {
      const control = form.get(field);
      const currentPath = path ? `${path}.${field}` : field;

      if (control instanceof FormGroup || control instanceof FormArray) {
        this.findInvalidControls(control, currentPath);
      } else {
        if (control?.invalid) {
          console.log('Invalid:', currentPath, control.errors);
        }
      }
    });
  }

  // get partners() {
  //   return this.keyPersonForm.get('partners') as FormArray;
  // }
addPartner() {
  const partner = this.fb.group({
    relationshipType: ['Partner'],
    ownership: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    fatherName: ['', Validators.required],
    gender: ['', Validators.required],
    dob: ['', Validators.required],
    mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    pan: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    education: ['', Validators.required],
    residenceAddress: this.fb.group({
      line1: ['', Validators.required],
      pincode: ['', Validators.required]
    }),
    isBusinessSameAsRegistered: [false],
    businessAddress: this.fb.group({
      line1: [''],
      city: [''],
      state: ['']
    })
  });

  this.setupPartnerSync(partner); 
  //  this.partner.push(partner);
}



  // removePartner(index: number) {
  //   if (this.partners.length > 1) {
  //     this.partners.removeAt(index);
  //   }
  // }

  onBack() {
    this.router.navigate(['/loan-dashboard']);
  }

  onNext() {
    debugger
    console.log('VALID:', this.keyPersonForm.valid);
    console.log('VALUE:', this.keyPersonForm.value);

    if (this.keyPersonForm.valid) {
      console.log('Form Submitted:', this.keyPersonForm.getRawValue());
      this.router.navigate(['/loan-dashboard']);
    } else {
      this.keyPersonForm.markAllAsTouched();
    }
  }

  expandAll() {
    this.accordion.openAll();
  }




  collapseAll() {
    this.accordion.closeAll();
  }

  navigateHome() {
    this.router.navigate(['/dashboard']);
  }

  navigateLoan() {
    this.router.navigate(['/loan-dashboard']);
  }
}
