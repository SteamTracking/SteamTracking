"use strict";

// Changes the moderators status of the user on the broadcast channel
function UpdateBroadcastChatModerator( strBaseURL, broadcastSteamID, moderatorSteamID, bAdd, strPersonaName )
{
	var $strMessage = ( bAdd ? 'Are you sure you want to add the following user as a moderator? They will be able mute other users on the broadcast chat.' : 'Are you sure you want to remove the following from channel moderator?' );
	$strMessage += " " + V_EscapeHTML( strPersonaName );
	var dialog = ShowConfirmDialog( 'Change Moderator Status for User?', $strMessage );
	dialog.done( function() {
		$J.ajax(
			{
				url: strBaseURL + '/broadcast/ajaxupdatechannelmod/',
				type: 'POST',
				data: {
					broadcaststeamid: broadcastSteamID,
					moderatorsteamid: moderatorSteamID,
					bAdd: bAdd ? 1 : 0,
					sessionid: g_sessionID
				},
				dataType: 'json'
			})
			.done(function (rgResult) {
				window.location.reload();
			})
			.fail(function (jqXHR) {
				ShowAlertDialog( 'Change Moderator Status for User?', 'An error was encountered while processing your request: ' + V_EscapeHTML( jqXHR.statusText ) );
			});
	});
}

// Change the chat mute / shadown mute status
function UpdateUserChatBan( strBaseURL, broadcastSteamID, issuerSteamID, chatterSteamID, banType, duration, bPerm, strPersonaName )
{
	$J.ajax(
		{
			url: strBaseURL + '/broadcast/ajaxupdateusermute/',
			type: 'POST',
			data: {
				broadcaststeamid: broadcastSteamID,
				issuersteamid: issuerSteamID,
				chattersteamid: chatterSteamID,
				bantype: banType,
				duration: duration,
				perm: bPerm ? 1 : 0,
				sessionid: g_sessionID
			},
			dataType: 'json'
		})
		.done(function (rgResult) {
			window.location.reload();
		})
		.fail(function () {
			var strError = 'Failed to mute %s. Please try again.';
			if ( banType == 0 )
			{
				strError = 'Failed to unmute %s. Please try again.';
			}
			ShowAlertDialog( 'Error', strError.replace( '%s', V_EscapeHTML( strPersonaName ) ) );
		});
}
