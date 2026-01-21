import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsuranceDetials } from './insurance-detials';

describe('InsuranceDetials', () => {
  let component: InsuranceDetials;
  let fixture: ComponentFixture<InsuranceDetials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsuranceDetials]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsuranceDetials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
