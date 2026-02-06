import { useBlockProps, RichText } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';

export default function Edit( { attributes, setAttributes } ) {
	const { name, bio } = attributes;

	const onChangeName = ( value ) => {
		setAttributes( { name: value } );
	};

	const onChangeBio = ( value ) => {
		setAttributes( { bio: value } );
	};
	return (
		<div { ...useBlockProps() }>
			<RichText
				tagName="h4"
				placeholder={ __( 'Full Name', 'team-member' ) }
				onChange={ ( value ) => onChangeName( value ) }
				value={ name }
				allowedFormats={ [] }
			/>

			<RichText
				tagName="p"
				placeholder={ __(
					'Write a short, engaging bio here…',
					'team-member'
				) }
				onChange={ ( value ) => onChangeBio( value ) }
				value={ bio }
				allowedFormats={ [] }
			/>
		</div>
	);
}
