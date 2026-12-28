import { Component, OnInit } from '@angular/core';
import { countries } from '../../const/countries';
import { FormControl, FormGroup, Validators, FormArray } from '@angular/forms';
import { STATES } from '../../const/state';

@Component({
  selector: 'app-reactiveform',
  templateUrl: './reactiveform.component.html',
  styleUrls: ['./reactiveform.component.scss']
})
export class ReactiveformComponent implements OnInit {
  signForm!: FormGroup
  countries1 = countries
  states1 = STATES


  constructor() { }

  ngOnInit(): void {
    this.createForm()
    this.onSameAddress()
    this.addDependence()

  }


  createForm() {
    this.signForm = new FormGroup({
      name: new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z ]+$'), Validators.minLength(5)]),
      email: new FormControl(null, [Validators.required, Validators.minLength(10), Validators.pattern('^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{8,}$')]),
      empId: new FormControl(null, [Validators.required, Validators.pattern('^[A-Z]{3}[0-9]{4}$')]),
      gender: new FormControl("Female", Validators.required),
      // address: new FormGroup({
      currentAddress: new FormGroup({
        country: new FormControl('India', Validators.required),
        state: new FormControl(null, Validators.required),
        city: new FormControl(null, Validators.required),
        pincode: new FormControl(null, [Validators.required, Validators.pattern('^[0-9]{6}$')])
      }),
      permanentAddress: new FormGroup({
        country: new FormControl('India', Validators.required),
        state: new FormControl(null, Validators.required),
        city: new FormControl(null, Validators.required),
        pincode: new FormControl(null, [Validators.required, Validators.pattern('^[0-9]{6}$')])
      }),
      // }),
      issameAddress: new FormControl({ value: false, disabled: true }),

      skills: new FormArray([new FormControl(null, Validators.required)]),
      dependends: new FormArray([])
    })
  }



  onSameAddress() {
    const permanentAddress = this.signForm.get('permanentAddress');
    const currentAddress = this.signForm.get('currentAddress');
    const issameAddress = this.signForm.get('issameAddress')
    if (currentAddress?.valid) {
      issameAddress?.enable()
    }
    else {
      issameAddress?.disable();
    }
    currentAddress?.statusChanges.subscribe(() => {
      if (currentAddress.valid) {
        issameAddress?.enable()
      }
      else {
        issameAddress?.setValue(false);
        issameAddress?.disable();
      }
    })
    issameAddress?.valueChanges.subscribe((res) => {
      if (res) {
        permanentAddress?.patchValue(currentAddress?.value)
        permanentAddress?.disable()
      }
      else {
        permanentAddress?.enable();
        permanentAddress?.reset();
      }
    })
    currentAddress?.valueChanges.subscribe((res) => {
      if (issameAddress?.value) {
        permanentAddress?.patchValue(res)
      }
    })
  }

  onSubmitEmp() {

  }

  get control() {
    return this.signForm.controls;
  }
  get skillArr() {
    return this.signForm.get('skills') as FormArray
  }

  onAddSkill() {
    if (this.skillArr.valid) {
      let skillControl = new FormControl(null, Validators.required)
      this.skillArr.push(skillControl)
    }
  }

  onRemoveSkill(i: number) {
    this.skillArr.removeAt(i)
  }

  get dependenceArr() {
    return this.signForm.get('dependends') as FormArray
  }

  addDependence() {
    let dependence = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      relationship: new FormControl(null, [Validators.required]),
      citizenship: new FormControl(null, [Validators.required]),
      isTravel: new FormControl(null, [Validators.required])
    })
    this.dependenceArr.push(dependence)
  }

  RemoveDependence(i: number) {
    this.dependenceArr.removeAt(i)
  }
}
