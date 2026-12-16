'use strict';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
	faCheck,
	faCircleCheck,
	faCircleExclamation,
	faFile,
	faFolder,
	faFolderOpen,
	faHandPointRight,
	faLightbulb,
	faPenToSquare,
	faSquareCheck,
	faStar,
	faStarHalfStroke,
} from '@fortawesome/free-solid-svg-icons';
import {
	faFile as faRegularFile,
	faFolder as faRegularFolder,
	faFolderOpen as faRegularFolderOpen,
	faStar as faRegularStar,
} from '@fortawesome/free-regular-svg-icons';

const icons = [
	faCheck,
	faCircleCheck,
	faCircleExclamation,
	faFile,
	faFolder,
	faFolderOpen,
	faHandPointRight,
	faLightbulb,
	faPenToSquare,
	faSquareCheck,
	faStar,
	faStarHalfStroke,
	faRegularFile,
	faRegularFolder,
	faRegularFolderOpen,
	faRegularStar,
];

export function getIconDefinition( icon ) {
	const [ prefix, name ] = Array.isArray( icon ) ? icon : [ 'fas', icon ];

	return icons.find( ( definition ) => {
		const [ , , aliases ] = definition.icon;
		return (
			definition.prefix === prefix &&
			( definition.iconName === name || aliases.includes( name ) )
		);
	} );
}

export default function FontAwesome( { icon } ) {
	const definition = getIconDefinition( icon );
	return definition ? <FontAwesomeIcon icon={ definition } /> : null;
}
