import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zwischen } from './zwischen';

describe('Zwischen', () => {
  let component: Zwischen;
  let fixture: ComponentFixture<Zwischen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zwischen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zwischen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
