import globals from 'globals';
import mdcs from 'eslint-config-mdcs';

export default [
	{
		files: [ '**/*.js' ],
		languageOptions: {
			ecmaVersion: 2020,
			sourceType: 'module',
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		rules: {
			...mdcs.rules,
		},
	},
];
