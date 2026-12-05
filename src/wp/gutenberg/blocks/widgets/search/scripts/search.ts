/* Scripts */
import type { SearchBlockContextType } from './search-types';

/* Selectors and classes for WordPress search blocks set to "button only", e.g. <form class="wp-block-search wp-block-search__button-only wp-block-search__searchfield-hidden" data-wp-context='{ "isSearchInputVisible": false, "inputId": "wp-block-search__input-1", "ariaLabelExpanded": "Submit Search", "ariaLabelCollapsed": "Expand search field" }'><div class="wp-block-search__inside-wrapper"><input class="wp-block-search__input" /><button class="wp-block-search__button" /></div></form>
   Note: WordPress opens the field with its Interactivity API (search/view.js), which never reaches Astro, so this replaces it using the same markup
   Note: named searchBlock so it doesn't clash with the site search (wp/search) */
const selectors = {
	form: '.wp-block-search.wp-block-search__button-only',
	input: '.wp-block-search__input',
	button: '.wp-block-search__button',
};

const classes = {
	hidden: 'wp-block-search__searchfield-hidden',
};

export const searchBlock = {
	getContext: (form: Element): SearchBlockContextType => {
		// Read the context WordPress prints on the form
		try {
			return JSON.parse(form.getAttribute('data-wp-context') ?? '{}') as SearchBlockContextType;
		} catch {
			return {};
		}
	},
	isVisible: (form: Element) => !form.classList.contains(classes.hidden),
	set: (form: Element, isVisible: boolean) => {
		// Show or hide the field, keeping the class and the input's and button's attributes in sync (same values as WordPress's state)
		// Note: while hidden, the button is type="button" so the first click opens the field instead of submitting
		const context = searchBlock.getContext(form);
		const input = form.querySelector(selectors.input);
		const button = form.querySelector(selectors.button);

		form.classList.toggle(classes.hidden, !isVisible);
		input?.setAttribute('aria-hidden', String(!isVisible));
		input?.setAttribute('tabindex', isVisible ? '0' : '-1');

		if (button) {
			button.setAttribute('type', isVisible ? 'submit' : 'button');
			button.setAttribute('aria-expanded', String(isVisible));
			const ariaLabel = isVisible ? context.ariaLabelExpanded : context.ariaLabelCollapsed;
			if (ariaLabel) button.setAttribute('aria-label', ariaLabel);
			if (!isVisible && context.inputId) {
				button.setAttribute('aria-controls', context.inputId);
			} else {
				button.removeAttribute('aria-controls');
			}
		}
	},
	update: () => {
		// Set each form's starting state, since WordPress only binds the attributes from its script
		// Note: call on every page load, since each navigation swaps in new content
		document.querySelectorAll(selectors.form).forEach((form) => {
			searchBlock.set(form, searchBlock.getContext(form).isSearchInputVisible === true);
		});
	},
	init: () => {
		// Handle every search block from document, so blocks on new pages work without new listeners
		// Note: call once, since the listeners stay on document across navigations
		document.addEventListener('click', (e) => {
			// Open the field on the first click, then let later clicks submit
			const button = e.target instanceof Element ? e.target.closest(selectors.button) : null;
			const form = button?.closest(selectors.form);
			if (!form || searchBlock.isVisible(form)) return;

			e.preventDefault();
			searchBlock.set(form, true);
			form.querySelector<HTMLInputElement>(selectors.input)?.focus();
		});

		document.addEventListener('keydown', (e) => {
			// Close the field on Escape and move focus back to the button
			if (e.key != 'Escape') return;
			const form = e.target instanceof Element ? e.target.closest(selectors.form) : null;
			if (!form || !searchBlock.isVisible(form)) return;

			searchBlock.set(form, false);
			form.querySelector<HTMLElement>(selectors.button)?.focus();
		});

		document.addEventListener('focusout', (e) => {
			// Close the field when focus leaves the form
			// Note: skip it when the whole window loses focus (e.g. switching tabs), since activeElement doesn't change then (same check as WordPress)
			const form = e.target instanceof Element ? e.target.closest(selectors.form) : null;
			if (!form || !searchBlock.isVisible(form)) return;
			if (e.relatedTarget instanceof Node && form.contains(e.relatedTarget)) return;
			if (e.target === document.activeElement) return;

			searchBlock.set(form, false);
		});
	},
};
