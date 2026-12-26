import { inject } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Goes to a store's own address. The page behind stays where it is, and the control used is focused first so
 * that closing can return there (some browsers do not focus a button that is clicked).
 */
export function injectOpenDossier(): (storeId: string, event: Event) => void {
  const router = inject(Router);
  return (storeId, event) => {
    event.preventDefault();
    (event.currentTarget as HTMLElement | SVGElement).focus({ preventScroll: true });
    void router.navigate(['/store', storeId], { scroll: 'manual' });
  };
}
