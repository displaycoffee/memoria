/* Styles */
import './styles/theme-toggle.scss';

/* Packages */
import type { ThemeMode } from '@displaycoffee/memoria/tokens';

/* Scripts */
import { settings } from '@/_core/data/settings';

/* Components */
import { Icon } from '@/components/icons/Icons';

/* Icon for each theme, so changing an icon never touches the styles */
const themeIcons = { light: 'sun', dark: 'moon' } satisfies Record<ThemeMode, IconNameType>;

export const ThemeToggle = () => {
	// Render the default theme, then themeToggle.update() (from container.ts) matches the visitor's theme after each page load
	// Note: the label stays "Dark mode", since the switch's checked state tells screen readers whether it's on, and CSS shows the light or dark icon from :checked
	const isDark = settings.theme.default === 'dark';
	const toggleId = 'theme-toggle-choice';

	return (
		<label className="theme-toggle pointer" htmlFor={toggleId}>
			<span className="theme-toggle-label sr-only">Dark mode</span>
			<input id={toggleId} className="theme-toggle-choice sr-only" defaultChecked={isDark} role="switch" type="checkbox" name="theme-toggle" />
			<span className="theme-toggle-icon theme-toggle-icon-light">
				<Icon name={themeIcons.light} size={'2xl'} />
			</span>
			<span className="theme-toggle-icon theme-toggle-icon-dark">
				<Icon name={themeIcons.dark} size={'2xl'} />
			</span>
		</label>
	);
};
