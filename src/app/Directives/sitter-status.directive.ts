import {Directive, ElementRef, Input, OnInit, Renderer2} from '@angular/core';

@Directive({
  selector: '[appSitterStatus]'
})
export class SitterStatusDirective implements OnInit{
  @Input() appSitterStatus:boolean | undefined; // Define with the same name of directive selector
  constructor(private el:ElementRef, private renderer:Renderer2) {}

  ngOnInit(): void {
      console.log(this.el.nativeElement);
    let span = this.renderer.createElement('span');
    this.renderer.setStyle(span, 'color', 'white');

    if(this.appSitterStatus) {
      this.renderer.setStyle(span, 'background', 'green');
      this.renderer.setProperty(span, 'innerText', 'Available');
    } else {
      this.renderer.setStyle(span, 'background', 'red');
      this.renderer.setProperty(span, 'innerText', 'Unavailable');
    }
    this.el.nativeElement.appendChild(span);
  }
}
