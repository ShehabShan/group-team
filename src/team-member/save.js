import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { name, bio } = attributes;

	return (
		<div { ...useBlockProps.save() }>
			<div className="tm-container">
				<div className="tm-content">
					<RichText.Content
						tagName="h4"
						className="tm-name"
						value={ name }
					/>
					<div className="tm-divider"></div>
					<RichText.Content
						tagName="p"
						className="tm-bio"
						value={ bio }
					/>
				</div>
			</div>
		</div>
	);
}
