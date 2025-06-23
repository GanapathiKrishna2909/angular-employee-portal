import { Pipe, PipeTransform } from '@angular/core';
import { formatDistanceToNow, format, isValid, parseISO } from 'date-fns';

export type DateFormatType =
  | 'short'
  | 'medium'
  | 'long'
  | 'relative'
  | 'time'
  | 'datetime'
  | 'iso'
  | 'display';

@Pipe({
  name: 'appDateFormat',
  standalone: true,
  pure: true,
})
export class DateFormatPipe implements PipeTransform {
  transform(value: string | Date | null | undefined, formatType: DateFormatType = 'medium'): string {
    if (!value) return '—';

    const date = typeof value === 'string' ? parseISO(value) : value;
    if (!isValid(date)) return 'Invalid date';

    try {
      switch (formatType) {
        case 'short':
          return format(date, 'MM/dd/yyyy');
        case 'medium':
          return format(date, 'MMM d, yyyy');
        case 'long':
          return format(date, 'MMMM d, yyyy');
        case 'relative':
          return formatDistanceToNow(date, { addSuffix: true });
        case 'time':
          return format(date, 'h:mm a');
        case 'datetime':
          return format(date, 'MMM d, yyyy h:mm a');
        case 'iso':
          return format(date, "yyyy-MM-dd'T'HH:mm:ss");
        case 'display':
          return format(date, 'EEE, MMM d, yyyy');
        default:
          return format(date, 'MMM d, yyyy');
      }
    } catch {
      return 'Invalid date';
    }
  }
}

// Updated: 2023-06-24

// Updated: 2023-08-23

// Updated: 2023-11-28

// Updated: 2023-12-08

// Updated: 2023-12-27

// Updated: 2024-03-31

// Updated: 2024-08-07

// Updated: 2024-12-19

// Updated: 2025-02-21

// Updated: 2025-02-25

// Updated: 2025-04-26

// Updated: 2025-06-18

// Updated: 2025-06-23
