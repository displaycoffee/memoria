/* Scripts */
import { utilsBrowser } from '@/_core/scripts/utils';
import { accordion } from '@/wp/gutenberg/blocks/design/accordion/scripts/accordion';
import { blocks } from '@/components/blocks/scripts/blocks';
import { comments } from '@/wp/comments/scripts/comments';
import { dropdown } from '@/components/dropdown/scripts/dropdown';
import { entryContent } from '@/wp/entry/scripts/entry-content';
import { file } from '@/wp/gutenberg/blocks/media/file/scripts/file';
import { forms } from '@/components/forms/scripts/forms';
import { image } from '@/components/image/scripts/image';
import { lightbox } from '@/wp/gutenberg/common/lightbox/scripts/lightbox';
import { overlay } from '@/components/overlay/scripts/overlay';
import { playlist } from '@/wp/gutenberg/blocks/media/playlist/scripts/playlist';
import { search } from '@/wp/search/scripts/search';
import { searchBlock } from '@/wp/gutenberg/blocks/widgets/search/scripts/search';
import { slideout } from '@/components/slideout/scripts/slideout';
import { tabs } from '@/wp/gutenberg/blocks/design/tabs/scripts/tabs';
import { themeToggle } from '@/components/theme-toggle/scripts/theme-toggle';

/* Cleanup for the previous page's min-height observer */
let cleanupMinHeight: (() => void) | undefined;

export const container = {
	setMinHeight: () => {
		// Set min-height on main
		// Note: each navigation swaps in a new main, so stop watching the old one first
		cleanupMinHeight?.();
		const mainContent = document.querySelector<HTMLElement>('#main-content');
		if (mainContent) cleanupMinHeight = utilsBrowser.setAvailableMinHeight(mainContent);
	},
	pageLoad: () => {
		// Runs after the first load and every ClientRouter navigation
		container.setMinHeight();
		accordion.update();
		blocks.revealAll('.section', 'section-visible');
		comments.load();
		file.update();
		forms.clearable.update();
		image.checkComplete();
		lightbox.update();
		playlist.update();
		search.updateType();
		searchBlock.update();
		tabs.update();
		themeToggle.update();
	},
	init: () => {
		// Note: call once, since the listeners stay on document across navigations
		// Astro doesn't re-run the script after a ClientRouter navigation, but it does dispatch astro:page-load after every navigation (including the first load)
		accordion.init();
		comments.init();
		dropdown.init();
		entryContent.init();
		forms.clearable.init();
		forms.scroll.init();
		image.init();
		lightbox.init();
		overlay.init();
		playlist.init();
		searchBlock.init();
		slideout.init();
		tabs.init();
		themeToggle.init();
		document.addEventListener('astro:page-load', container.pageLoad);
	},
};
