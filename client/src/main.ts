import 'zone.js'
import { bootstrapApplication } from '@angular/platform-browser'
import { provideHttpClient, withFetch } from '@angular/common/http'
import { provideRouter } from '@angular/router'
import { routes } from './routes'
import { AppComponent } from './app.component'

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withFetch()),
    provideRouter(routes)
  ]
}).catch(err => console.error(err))
