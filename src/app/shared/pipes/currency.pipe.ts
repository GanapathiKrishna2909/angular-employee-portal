import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'appCurrency',
  standalone: true,
  pure: true,
})
export class AppCurrencyPipe implements PipeTransform {
  transform(
    value: number | null | undefined,
    currency: string = 'USD',
    locale: string = 'en-US',
    showSymbol: boolean = true,
    decimals: number = 2
  ): string {
    if (value === null || value === undefined || isNaN(value)) return '—';

    const formatted = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);

    return showSymbol ? formatted : formatted.replace(/[^0-9.,]/g, '').trim();
  }
}

// Updated: 2023-06-20

// Updated: 2023-07-10

// Updated: 2023-08-10

// Updated: 2023-08-30

// Updated: 2023-11-09

// Updated: 2023-11-10

// Updated: 2024-03-29

// Updated: 2024-04-02

// Updated: 2024-04-25

// Updated: 2024-07-03

// Updated: 2024-07-18

// Updated: 2024-08-20

// Updated: 2024-09-23

// Updated: 2025-01-01

// Updated: 2025-02-21

// Updated: 2025-05-09
