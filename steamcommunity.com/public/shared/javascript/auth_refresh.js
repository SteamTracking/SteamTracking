
document.addEventListener( "DOMContentLoaded", InitRefresh );

function InitRefresh()
{
	if ( typeof window.g_wapitExpiry === 'number' )
	{
				var offset = Math.floor( Math.random() * 600 ) + 1800;
		var timeout = ( window.g_wapitExpiry - offset ) * 1000 - Date.now();
				window.setTimeout( Refresh, timeout );
	}
}

function Refresh()
{
	
	$J.ajax( {
		type: 'POST',
		url: 'https://login.steampowered.com/jwt/ajaxrefresh',
		data: { redir: window.location.href },
		crossDomain: true,
		xhrFields: { withCredentials: true },
	} ).done( function( response )
	{
		
		if ( !response.success )
			return;

		$J.ajax( {
			type: 'POST',
			url: response.login_url,
			data: response,
		} ).done( function( response )
		{
			
			if ( response.result === 1 && typeof response.rtExpiry === 'number' )
			{
				window.g_wapitExpiry = response.rtExpiry;
				InitRefresh();
			}
		} );
	} );
}
