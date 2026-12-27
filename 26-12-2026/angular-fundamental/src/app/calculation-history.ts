import { Component, Input } from '@angular/core';

export interface CalculationRecord {
  expression: string;
  result: number;
}

@Component({
  selector: 'app-calculation-history',
  template: `
    <section class="history" aria-labelledby="history-title">
      <h2 id="history-title">ประวัติการคำนวณ</h2>
      @if (records.length === 0) {
        <p class="empty">ยังไม่มีประวัติการคำนวณ</p>
      } @else {
        <ol>
          @for (record of records; track $index) {
            <li>{{ record.expression }} = {{ record.result }}</li>
          }
        </ol>
      }
    </section>
  `,
  styles: `
    .history {
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e2e8f0;
    }

    h2 {
      margin: 0 0 1rem;
      font-size: 1.15rem;
    }

    ol {
      display: grid;
      gap: 0.65rem;
      margin: 0;
      padding-left: 1.5rem;
    }

    li {
      padding: 0.75rem 1rem;
      border-radius: 0.65rem;
      background: #f1f5f9;
      font-variant-numeric: tabular-nums;
    }

    .empty {
      color: #64748b;
    }
  `,
})
export class CalculationHistory {
  @Input() records: CalculationRecord[] = [];
}
