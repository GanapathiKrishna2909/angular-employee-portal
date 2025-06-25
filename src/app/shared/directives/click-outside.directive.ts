import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Output,
  OnDestroy,
  Input,
} from '@angular/core';

@Directive({
  selector: '[appClickOutside]',
  standalone: true,
})
export class ClickOutsideDirective implements OnDestroy {
  @Output() appClickOutside = new EventEmitter<MouseEvent>();
  @Input() clickOutsideEnabled = true;

  constructor(private elementRef: ElementRef) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.clickOutsideEnabled) return;
    const target = event.target as Node;
    const isInsideElement = this.elementRef.nativeElement.contains(target);
    if (!isInsideElement) {
      this.appClickOutside.emit(event);
    }
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEscapeKey(event: KeyboardEvent): void {
    if (!this.clickOutsideEnabled) return;
    this.appClickOutside.emit(event as any);
  }

  ngOnDestroy(): void {
    // cleanup handled by Angular
  }
}

// Updated: 2023-03-24

// Updated: 2023-05-11

// Updated: 2023-06-13

// Updated: 2023-06-19

// Updated: 2023-08-27

// Updated: 2023-09-18

// Updated: 2023-09-20

// Updated: 2023-11-04

// Updated: 2023-12-06

// Updated: 2024-02-29

// Updated: 2024-03-17

// Updated: 2024-04-16

// Updated: 2024-06-08

// Updated: 2024-06-24

// Updated: 2024-08-21

// Updated: 2024-10-09

// Updated: 2024-11-05

// Updated: 2024-11-24

// Updated: 2024-12-25

// Updated: 2025-02-14

// Updated: 2025-02-27

// Updated: 2025-03-06

// Updated: 2025-04-15

// Updated: 2025-05-26

// Updated: 2025-06-25
