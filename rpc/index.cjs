
delete require.cache[ module.filename ];

module.exports = ( input, okay, fail, context ) => {

	const action = input.action;

	if( action == "hello" ) {
		return okay( { message: "Welcome!" } );
	}

	okay( { error: "Invalid action: "+action } );

};

