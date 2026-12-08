import { registerBlockType } from '@wordpress/blocks';

import metadata from './block.json';
import icon from './icon';
import edit from './edit';
import save from './save';
import deprecated from './deprecated';
import example from './example';

import './style.scss';

registerBlockType( metadata.name, {
	icon: {
		src: icon,
	},
	edit,
	template: [
		[ 'snow-monkey-blocks/pricing-table-item' ],
		[ 'snow-monkey-blocks/pricing-table-item' ],
	],
	save,
	deprecated,
	example,
} );
