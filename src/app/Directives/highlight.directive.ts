import {Directive, ElementRef, HostListener, Renderer2} from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {

  constructor(private el:ElementRef, private renderer:Renderer2) { }

  @HostListener('mouseenter') onMouseEnter() {
    console.log('enter', this.el.nativeElement);
    //this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'red')
    this.renderer.addClass(this.el.nativeElement, 'hover');
  }

  @HostListener('mouseleave') onMouseLeave() {
    console.log('leave', this.el.nativeElement); // represent for h2 because we place directive there
    //this.renderer.removeStyle(this.el.nativeElement, 'backgroundColor');
    this.renderer.removeClass(this.el.nativeElement, 'hover');
  }
}
