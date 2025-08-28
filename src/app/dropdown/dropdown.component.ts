import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.css'
})
export class DropdownComponent {
  expanded = false;
  focusedIndex = 0;
  liveMessage = '';

  options = [
    { id: 'option1', label: 'Option 1' },
    { id: 'option2', label: 'Option 2' },
    { id: 'option3', label: 'Option 3' },
  ];

  selectedOptions = new Set<string>();

  onFocus() {
    if (!this.expanded) {
      this.liveMessage = 'Press Enter and use arrow keys to navigate';
    }
  }

  toggleExpand() {
    this.expanded = !this.expanded;
  
    if (this.expanded) {
      this.focusedIndex = 0;
      this.liveMessage = '';
  
      // Only move focus once, after opening
      setTimeout(() => {
        const options = document.querySelectorAll<HTMLDivElement>('fieldset div[role="option"]');
        const firstCheckbox = options[0]?.querySelector<HTMLInputElement>('input[type="checkbox"]');
        
        // Focus only if it's not already focused
        if (firstCheckbox && document.activeElement !== firstCheckbox) {
          firstCheckbox.focus();
        }
      });
    }
  }
  

  toggleSelection(optionId: string, event: Event) {
    event.stopPropagation();
    const checked = (event.target as HTMLInputElement).checked;

    if (checked) {
      this.selectedOptions.add(optionId);
    } else {
      this.selectedOptions.delete(optionId);
    }
  }

  onKeydown(event: KeyboardEvent) {
    const total = this.options.length;
    let handled = false;
  
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.focusedIndex = (this.focusedIndex + 1) % total;
      handled = true;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.focusedIndex = (this.focusedIndex - 1 + total) % total;
      handled = true;
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.expanded = false;
  
      // Return focus to button
      setTimeout(() => {
        const button = document.getElementById('dropdown-button');
        button?.focus();
      });
  
      return;
    }
  
    if (handled) {
      // Only focus if this was an arrow key
      setTimeout(() => {
        const option = document.querySelectorAll<HTMLDivElement>('fieldset div[role="option"]')[this.focusedIndex];
        const checkbox = option?.querySelector<HTMLInputElement>('input[type="checkbox"]');
        checkbox?.focus();
      });
    }
  }
  
  

  toggleSelectionByClick(optionId: string) {
    if (this.selectedOptions.has(optionId)) {
      this.selectedOptions.delete(optionId);
    } else {
      this.selectedOptions.add(optionId);
    }
  }
}
