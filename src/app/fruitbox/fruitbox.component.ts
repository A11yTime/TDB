import { Component, Input, ElementRef, ViewChildren, QueryList, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fruitbox',
  templateUrl: './fruitbox.component.html',
  imports: [CommonModule], 
  styleUrls: ['./fruitbox.component.css'],
  standalone: true,
})
export class FruitboxComponent implements AfterViewInit {
  @Input() options: string[] = [];
  @Input() label: string = 'Select options';

  isOpen = false;
  selected = new Set<string>();
  activeIndex = 0;

  // To access option DOM elements for focus management
  @ViewChildren('optionItem') optionItems!: QueryList<ElementRef<HTMLDivElement>>;

  ngAfterViewInit() {
    // Optionally do something after view init
  }

  get selectedArray(): string[] {
    return Array.from(this.selected);
  }
  

  toggleList(show: boolean) {
    this.isOpen = show;
    if (show) {
      this.activeIndex = 0;
      // Focus first option after opening dropdown (defer focus to next tick)
      setTimeout(() => this.focusActiveOption(), 0);
    }
  }

  onInputClick() {
    this.toggleList(!this.isOpen);
  }

  onInputKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggleList(!this.isOpen);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.toggleList(false);
    }
  }
  

  onOptionKeydown(event: KeyboardEvent, index: number) {
    const maxIndex = this.options.length - 1;
  
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.setActive(Math.min(index + 1, maxIndex));
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.setActive(Math.max(index - 1, 0));
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.toggleSelection(this.options[index]);
        break;
      case 'Escape':
        event.preventDefault();
        this.toggleList(false);
        break;
      // case 'Tab':
      //   event.preventDefault(); // Prevent tab from escaping the list
      //   break;
    }
  }
  

  setActive(index: number) {
    this.activeIndex = index;
    this.focusActiveOption();
  }

  focusActiveOption() {
    const optionsArray = this.optionItems.toArray();
    if (optionsArray[this.activeIndex]) {
      optionsArray[this.activeIndex].nativeElement.focus();
    }
  }

  toggleSelection(option: string) {
    if (this.selected.has(option)) {
      this.selected.delete(option);
    } else {
      this.selected.add(option);
    }
  }

  isSelected(option: string): boolean {
    return this.selected.has(option);
  }

  // Optional: Save and Cancel handlers to close dropdown and do something
  save() {
    this.toggleList(false);
  }

  cancel() {
    this.toggleList(false);
  }
}
