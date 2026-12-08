import { registerBlockType } from '@wordpress/blocks';

import metadata from './block.json';
import icon from '../spider-slider/icon';
import edit from './edit';
import save from './save';
import deprecated from './deprecated';

import './style.scss';

registerBlockType( metadata.name, {
	icon: {
		src: icon,
	},
	edit,
	template: [ [ 'snow-monkey-blocks/thumbnail-gallery-item' ] ],
	save,
	deprecated,
} );
