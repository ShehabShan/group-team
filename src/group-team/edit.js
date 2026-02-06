import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InnerBlocks,
	InspectorControls,
} from '@wordpress/block-editor';

import { PanelBody, RangeControl } from '@wordpress/components';

export default function Edit( { attributes, setAttributes } ) {
	const { columns } = attributes;

	const onChangeColumns = ( value ) => {
		setAttributes( { columns: value } );
	};

	return (
		<div { ...useBlockProps() }>
			<InspectorControls>
				<PanelBody title={ __( 'Grid Settings', 'group-team' ) }>
					<RangeControl
						label={ __( 'Number of columns', 'group-team' ) }
						onChange={ onChangeColumns }
						value={ columns }
						min={ 1 }
						max={ 6 }
						step={ 1 }
					/>
				</PanelBody>
			</InspectorControls>

			<div className={ `team-member-grid ` }>
				<InnerBlocks
					className={ `has-${ columns }-columns` }
					allowedBlocks={ [ 'create-block/team-member' ] }
					template={ [
						[ 'create-block/team-member' ],
						[ 'create-block/team-member' ],
						[ 'create-block/team-member' ],
					] }
				/>
			</div>
		</div>
	);
}
