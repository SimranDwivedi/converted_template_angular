import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Concactform } from './concactform';

describe('Concactform', () => {
  let component: Concactform;
  let fixture: ComponentFixture<Concactform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Concactform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Concactform);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
