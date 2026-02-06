import { InnerBlocks, useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { columns } = attributes;

	return (
		<div { ...useBlockProps.save() }>
			{ /* Add this wrapper so the CSS can find the grid */ }
			<div className={ `team-member-grid has-${ columns }-columns` }>
				<InnerBlocks.Content />
			</div>
		</div>
	);
}
