import { Component, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'

type DayPlan = { day: number, city: string, activities: string[] }

@Component({
  standalone: true,
  selector: 'planner',
  imports: [CommonModule, FormsModule],
  template: `
    <h2>מתכנן טיול</h2>
    <form (ngSubmit)="addDay()" style="display:flex; gap:8px; flex-wrap:wrap; align-items:center">
      <label>עיר: <input [(ngModel)]="city" name="city"/></label>
      <label>פעילות: <input [(ngModel)]="activity" name="activity"/></label>
      <button type="button" (click)="addActivity()">הוסף פעילות</button>
      <button type="submit">הוסף יום</button>
    </form>

    <p *ngIf="currentActivities().length">פעילויות ליום הבא: {{ currentActivities().join(', ') }}</p>

    <ul>
      <li *ngFor="let d of plan()">
        <strong>יום {{ d.day }} ב{{ d.city }}:</strong>
        <span>{{ d.activities.join(', ') }}</span>
      </li>
    </ul>

    <button (click)="save()">שמור כתוכנית</button>
    <p *ngIf="savedId()">נשמר בהצלחה, מזהה: {{ savedId() }}</p>
  `
})
export class PlannerComponent {
  city = ''
  activity = ''
  private _activities = signal<string[]>([])
  plan = signal<DayPlan[]>([])
  savedId = signal<string | null>(null)

  currentActivities = this._activities

  addActivity() {
    if (this.activity.trim()) {
      this._activities.update(a => [...a, this.activity.trim()])
      this.activity = ''
    }
  }

  addDay() {
    if (!this.city.trim() && this._activities().length === 0) return
    const day = this.plan().length + 1
    this.plan.update(p => [...p, { day, city: this.city.trim() || 'ללא', activities: this._activities() }])
    this.city = ''
    this._activities.set([])
  }

  async save() {
    const res = await fetch('/api/itineraries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: this.plan() })
    })
    const data = await res.json()
    this.savedId.set(data.id || null)
  }
}
