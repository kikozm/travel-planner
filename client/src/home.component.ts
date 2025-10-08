import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'

@Component({
  standalone: true,
  selector: 'home',
  imports: [RouterLink],
  template: `
    <h2>ברוך הבא</h2>
    <p>זה דמו בסיסי שמדגים אנגולר 20 עם שרת Node.</p>
    <p><a routerLink="/planner">התחל לתכנן טיול</a> או <a routerLink="/chat">שאל את העוזר</a></p>
  `
})
export class HomeComponent {}
