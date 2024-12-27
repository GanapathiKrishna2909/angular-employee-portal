import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="app-footer">
      <span class="footer-text">
        &copy; {{ currentYear }} Employee Management Portal &mdash; v1.0.0
      </span>
      <span class="footer-links">
        <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>
        <span class="divider">|</span>
        <a href="/terms" target="_blank" rel="noopener">Terms of Service</a>
        <span class="divider">|</span>
        <a href="mailto:support@company.com">Support</a>
      </span>
    </footer>
  `,
  styles: [`
    .app-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 24px;
      background: #f5f5f5;
      border-top: 1px solid #e0e0e0;
      font-size: 0.78rem;
      color: #757575;
      flex-wrap: wrap;
      gap: 8px;

      .footer-links {
        display: flex;
        align-items: center;
        gap: 8px;

        a {
          color: #1565c0;
          text-decoration: none;
          &:hover { text-decoration: underline; }
        }

        .divider { color: #bdbdbd; }
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}

// Updated: 2023-03-16

// Updated: 2023-05-03

// Updated: 2023-05-30

// Updated: 2023-07-17

// Updated: 2023-07-26

// Updated: 2023-07-31

// Updated: 2023-09-22

// Updated: 2023-12-29

// Updated: 2024-06-25

// Updated: 2024-07-01

// Updated: 2024-08-29

// Updated: 2024-09-28

// Updated: 2024-10-25

// Updated: 2024-12-17

// Updated: 2024-12-18

// Updated: 2024-12-27
