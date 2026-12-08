import { registerBlockType } from '@wordpress/blocks';

import metadata from './block.json';
import icon from './icon';
import edit from './edit';
import save from './save';
import deprecated from './deprecated';

import './style.scss';
import './index.scss';

registerBlockType( metadata.name, {
	icon: {
		src: icon,
	},
	edit,
	template: [ [ 'snow-monkey-blocks/testimonial-item' ] ],
	save,
	deprecated,
} );
