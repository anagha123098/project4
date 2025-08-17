import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SinglaPage } from './singla-page';

describe('SinglaPage', () => {
  let component: SinglaPage;
  let fixture: ComponentFixture<SinglaPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SinglaPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SinglaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
