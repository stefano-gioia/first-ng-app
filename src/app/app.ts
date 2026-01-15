import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuList } from './components/menu-list/menu-list';
import { MenuLink } from './model/menu-link';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-ng-app');

  menu: MenuLink[] = [
    { title: 'Explore the Docs', link: 'https://angular.dev' },
    { title: 'Learn with Tutorials', link: 'https://angular.dev/tutorials' },
    { title: 'Prompt and best practices for AI', link: 'https://angular.dev/ai/develop-with-ai' },
    { title: 'CLI Docs', link: 'https://angular.dev/tools/cli' },
    { title: 'Angular Language Service', link: 'https://angular.dev/tools/language-service' },
    { title: 'Angular DevTools', link: 'https://angular.dev/tools/devtools' },
    { title: 'Digitalminds', link: 'https://digitalminds.it' },
    { title: 'WellD', link: 'https://welld.ch' },
  ];

  socialLinks: MenuLink[] = [
     { title: 'Youtube', link: 'https://www.youtube.com/channel/UCbn1OgGei-DV7aSRo_HaAiw' },
     { title: 'GitHub', link: 'https://github.com/angular/angular' },
  ];

}
