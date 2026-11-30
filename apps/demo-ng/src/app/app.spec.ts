import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('DSFR');
  });

  it('associe chaque section à sa référence DSFR', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const frames = [...compiled.querySelectorAll('app-demo-pair iframe')];
    expect(frames).toHaveLength(13);
    expect(frames[0].getAttribute('src')).toBe('reference.html#buttons');
  });
});
