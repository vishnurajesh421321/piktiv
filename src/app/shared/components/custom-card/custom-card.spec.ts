import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { CustomCard } from './custom-card';
import { Photo } from '../../../features/models/photos.interface';

describe('CustomCard', () => {
  let component: CustomCard;
  let fixture: ComponentFixture<CustomCard>;

  const photo: Photo = {
    id: 10,
    author: 'Author',
    width: 120,
    height: 120,
    url: 'https://example.com',
    download_url: 'https://picsum.photos/id/10/120/120',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomCard],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('photo', photo);
    fixture.detectChanges();
  });

  it('should renders image and emits selected photo on click', () => {
    const emitSpy = vi.spyOn(component.selectedPhoto, 'emit');

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();

    expect(fixture.nativeElement.querySelector('img').getAttribute('src')).toContain(
      photo.download_url,
    );
    expect(emitSpy).toHaveBeenCalledWith(photo);
  });
});
