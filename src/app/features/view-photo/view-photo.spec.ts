import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPhoto } from './view-photo';

describe('ViewPhoto', () => {
  let component: ViewPhoto;
  let fixture: ComponentFixture<ViewPhoto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewPhoto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewPhoto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
