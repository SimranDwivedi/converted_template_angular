import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Indx } from './indx';

describe('Indx', () => {
  let component: Indx;
  let fixture: ComponentFixture<Indx>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Indx]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Indx);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
