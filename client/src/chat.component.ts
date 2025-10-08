import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'

@Component({
  standalone: true,
  selector: 'chat',
  imports: [CommonModule, FormsModule],
  template: `
    <h2>צ'אט תכנון</h2>
    <div style="display:flex; gap:8px">
      <input [(ngModel)]="q" placeholder="שאל שאלה על היעד" style="flex:1"/>
      <button (click)="ask()">שלח</button>
    </div>
    <div *ngIf="a" style="margin-top:12px; white-space:pre-wrap">{{ a }}</div>
  `
})
export class ChatComponent {
  q = ''
  a = ''

  async ask() {
    const res = await fetch('/api/assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: this.q })
    })
    const data = await res.json()
    this.a = data.answer || ''
  }
}
