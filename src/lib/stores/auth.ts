import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const initialValue = browser ? localStorage.getItem('isLoggedIn') === 'true' : false;

export const isLoggedIn = writable(initialValue);

if (browser) {
    isLoggedIn.subscribe((value) => {
        if (value) {
            localStorage.setItem('isLoggedIn', 'true');
        } else {
            localStorage.removeItem('isLoggedIn');
        }
    });
}
