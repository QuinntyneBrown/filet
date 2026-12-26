import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** A titled placeholder for a view a later issue builds. */
@Component({
  selector: 'app-coming',
  imports: [RouterLink],
  templateUrl: './coming.html',
  styleUrl: './coming.scss',
})
export class Coming {
  readonly heading = input.required<string>();
  readonly lang = input<string | null>(null);
}
