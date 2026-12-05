/* Packages */
import basicSsl from '@vitejs/plugin-basic-ssl';
import Icons from 'unplugin-icons/vite';
import { assetFileNames, chunkFileNames, cssTarget, entryFileNames, tokensWatch } from '@displaycoffee/memoria/vite';

export const viteUtils = {
	plugins: [
		basicSsl(),
		tokensWatch(),
		Icons({
			compiler: 'jsx',
			jsx: 'react',
		}),
	],
	assetFileNames,
	chunkFileNames,
	cssTarget,
	entryFileNames,
};
