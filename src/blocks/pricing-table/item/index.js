import { registerBlockType } from '@wordpress/blocks';
import { __ } from '@wordpress/i18n';
import { addFilter } from '@wordpress/hooks';

import metadata from './block.json';
import icon from '../icon';
import edit from './edit';
import save from './save';
import deprecated from './deprecated';

registerBlockType( metadata.name, {
	icon: {
		src: icon,
	},
	edit,
	template: [
		[
			'core/list-item',
			{ placeholder: __( 'Write a description…', 'snow-monkey-blocks' ) },
		],
	],
	save,
	deprecated,
} );

function addCoreListItemToPricingTable( settings, name ) {
	if ( name !== 'core/list-item' ) {
		return settings;
	}

	let parents = [];
	if ( null != settings?.parent ) {
		if ( Array.isArray( settings.parent ) ) {
			parents = settings.parent;
		} else {
			parents = [ settings.parent ];
		}
	}

	return {
		...settings,
		parent: [ ...parents, metadata.name ],
	};
}

addFilter(
	'blocks.registerBlockType',
	'snow-monkey-blocks/add-core-list-item-to-pricing-table',
	addCoreListItemToPricingTable
);
