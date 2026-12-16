// Run in the block editor console with Snow Monkey Blocks active.
( () => {
	const { parse, serialize } = window.wp.blocks;
	const name = 'snow-monkey-blocks/alert';
	const paragraphs = [ 'First', 'Second' ];
	const cases = [
		{ icon: 'circle-exclamation' },
		{
			icon: 'circle-exclamation',
			attributes: { modifier: 'warning', iocn: 'circle-exclamation' },
		},
		{ icon: 'exclamation-circle' },
		{ icon: 'bell', attributes: { icon: 'bell' } },
		{ icon: 'circle-exclamation', current: true },
	];

	const failures = [];
	for ( const { icon, attributes = {}, current } of cases ) {
		const modifier = attributes.modifier || '';
		const style = modifier ? ` smb-alert--${ modifier }` : '';
		const body = paragraphs
			.map( ( text ) =>
				current
					? `<!-- wp:paragraph --><p>${ text }</p><!-- /wp:paragraph -->`
					: `<p>${ text }</p>`
			)
			.join( '\n' );
		let html = `<!-- wp:${ name } ${ JSON.stringify( attributes ) } -->
<div class="wp-block-snow-monkey-blocks-alert smb-alert${ style }"><div class="smb-alert__title"><i class="fa-solid fa-${ icon }"></i><strong>Notice</strong></div><div class="smb-alert__body">${ body }</div></div>
<!-- /wp:${ name } -->`;

		for ( const stage of [ 'load', 'reload' ] ) {
			const blocks = parse( html );
			const [ alert ] = blocks;
			if (
				blocks.length !== 1 ||
				alert.name !== name ||
				! alert.isValid ||
				alert.attributes.title !== 'Notice' ||
				alert.attributes.icon !== icon ||
				alert.attributes.modifier !== modifier ||
				alert.innerBlocks.length !== paragraphs.length ||
				! alert.innerBlocks.every(
					( block, index ) =>
						block.isValid &&
						block.name === 'core/paragraph' &&
						String( block.attributes.content ) ===
							paragraphs[ index ]
				)
			) {
				failures.push(
					`${ current ? 'current' : 'legacy' } ${ icon } ${ modifier } ${ stage }`
				);
				break;
			}
			html = serialize( blocks );
		}
	}
	if ( failures.length ) {
		throw new Error( failures.join( '\n' ) );
	}
	return 'All alert cases passed.';
} )();
