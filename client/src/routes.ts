import { Routes } from '@angular/router'
import { PlannerComponent } from './planner.component'
import { ChatComponent } from './chat.component'
import { HomeComponent } from './home.component'

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'planner', component: PlannerComponent },
  { path: 'chat', component: ChatComponent },
  { path: '**', redirectTo: '' }
]
