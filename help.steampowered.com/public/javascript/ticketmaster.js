"use strict";

var g_strRawQuicktextInput = "";

// rgClaimFilters: optional extra AjaxClaimTicketCategory params (app review claim filters, see ClaimAppReviewTickerCategoryRequests)
function ClaimTickerCategoryHelper( elButton, ulCategoryID, strUrl, strCategoryName, bRequestElevated, strError, strEmpty, rgClaimFilters )
{
	// replace with throbber, save old html
	var $Button = $J( elButton );
	var $Throbber = $J( "<div class=\"throbber\">\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t<\/div>" );
	var oldHTML = $Button.html();
	$Button.html( $Throbber );
	$Throbber.addClass( 'loading' );

	// disable all buttons
	$Button.closest( '.ticker_buckets' ).find( '.ticker_bucket_claim' ).css( 'pointer-events', 'none' );

	$J.ajax({
		type: "POST",
		url: strUrl,
		data: $J.extend( {
			category: ulCategoryID,
			request_elevated: bRequestElevated ? 1 : 0
		}, rgClaimFilters || {} )
	})
	.fail( function( xhr )
	{
		ShowAlertDialog( 'Ticketmaster', strError.replace( /%s/, strCategoryName ) ).done( function() { location.reload(); } );
	})
	.done( function( data )
	{
		if ( data.num_assigned > 0 )
		{
			location.reload();
		}
		else if ( bRequestElevated )
		{
			var strBody = 'There are no more pending, escalated %s tickets.<br><br>Would you like to claim a few non-elevated tickets?'.replace( /%s/, strCategoryName );
			var $Dialog = ShowConfirmDialog( 'Ticketmaster', strBody, 'Claim Tickets', 'Cancel' )
			.done( function()
			{
				ClaimTickerCategoryHelper( elButton, ulCategoryID, strUrl, strCategoryName, false, strError, strEmpty, rgClaimFilters );
			});
		}
		else
		{
			ShowAlertDialog( 'Ticketmaster', strEmpty.replace( /%s/, strCategoryName ) ).done( function() { location.reload(); } );
		}
	})
	.always( function( data )
	{
		$Button.html( oldHTML );
		$Button.closest( '.ticker_buckets' ).find( '.ticker_bucket_claim' ).css( 'pointer-events', 'auto' );
	});

	return false;
}

function ClaimTickerCategoryRequests( elButton, ulCategoryID, strCategoryName, bRequestElevated )
{
	return ClaimTickerCategoryHelper( elButton, ulCategoryID, 'https://help.steampowered.com/ticketmaster/AjaxClaimTicketCategory/', strCategoryName, bRequestElevated, 'An error occurred while retrieving %s tickets. Please try again.', 'There are no more pending %s tickets. Please select another category.' )
}

// App review (StoreReview/BuildReview) buckets: opens a dialog to pick review level / submission status / app details flag
// filters, showing how many waiting tickets match each option for the current selection, then claims with those filters.
// bStoreReview: store page reviews have no review level, so the review level row isn't shown (always Any)
function ClaimAppReviewTickerCategoryRequests( elButton, ulCategoryID, strCategoryName, bRequestElevated, bStoreReview )
{
	var rgFilters = {
		app_testing_review_level: 0,
		app_testing_submission_status: 0,
		app_details_flags: 0
	};

	var $Content = $J( '<div/>', { 'class': 'appreview_claim_dialog' } );

	// label with a count placeholder filled in by RefreshCounts; strCountKey is a key in the AjaxGetAppReviewDataForCategory response.
	// bFixed counts don't depend on the selected filters so they're only filled in once and skip the loading state
	function CreateLabelWithCount( strLabel, strCountKey, nFlag, bFixed )
	{
		var $Count = $J( '<span/>', { 'class': bFixed ? 'appreview_claim_count_fixed' : 'appreview_claim_count', text: '…' } );
		if ( strCountKey )
			$Count.attr( 'data-count-key', strCountKey );
		else
			$Count.attr( 'data-flag', nFlag );

		return $J( '<span/>' ).append( $J( '<span/>', { text: ' ' + strLabel + ' (' } ), $Count, ')' );
	}

	function AddButtonRow( strTitle, strFilterKey, rgOptions, bFixedCounts )
	{
		var $Buttons = $J( '<div/>', { 'class': 'appreview_claim_row_buttons' } );
		rgOptions.forEach( function( option )
		{
			var $Button = $J( '<div/>', { 'class': 'btn_medium btnv6_blue_hoverfade appreview_claim_option' } )
				.toggleClass( 'appreview_claim_option_selected', option.value == rgFilters[ strFilterKey ] )
				.append( CreateLabelWithCount( option.label, option.countKey, null, bFixedCounts ) );

			$Button.on( 'click', function()
			{
				if ( rgFilters[ strFilterKey ] == option.value )
					return;

				rgFilters[ strFilterKey ] = option.value;
				$Buttons.children().removeClass( 'appreview_claim_option_selected' );
				$Button.addClass( 'appreview_claim_option_selected' );
				RefreshCounts();
			});

			$Buttons.append( $Button );
		});

		$Content.append( $J( '<div/>', { 'class': 'appreview_claim_row' } ).append( $J( '<div/>', { 'class': 'appreview_claim_row_title', text: strTitle } ), $Buttons ) );
	}

	// review level counts are unfiltered. Store reviews have no review level, so the row is left out and the filter stays Any
	if ( !bStoreReview )
	{
		AddButtonRow( 'Choose scope of testing', 'app_testing_review_level', [
			{ value: 0, label: 'All', countKey: 'total' },
			{ value: 1, label: 'Full', countKey: 'review_level_full' },
			{ value: 2, label: 'Conditional', countKey: 'review_level_conditional' }
		], true );
	}

	AddButtonRow( 'Choose status of submission', 'app_testing_submission_status', [
		{ value: 0, label: 'All', countKey: 'submission_status_any' },
		{ value: 1, label: 'New', countKey: 'submission_status_new' },
		{ value: 2, label: 'Resubmissions', countKey: 'submission_status_resubmission' }
	] );

	// app details flags enabled in the agent's settings g_rgAgentAppDetailsFlags (every flag for Valve escalated agents),
	// none selected by default. Store page review tickets never have the build review only flags, so those aren't offered
	var rgAgentFlags = ( typeof g_rgAgentAppDetailsFlags !== 'undefined' ) ? g_rgAgentAppDetailsFlags : [];
	if ( bStoreReview )
		rgAgentFlags = rgAgentFlags.filter( function( agentFlag ) { return !agentFlag.build_review_only; } );
	var $FlagsRow = $J( '<div/>', { 'class': 'appreview_claim_row' } ).append( $J( '<div/>', { 'class': 'appreview_claim_row_title', text: 'Only claim apps with...' } ) );
	if ( rgAgentFlags.length == 0 )
	{
		$FlagsRow.append( $J( '<div/>', { 'class': 'appreview_claim_noflags', text: 'No app review flags are enabled in your settings.' } ) );
	}
	rgAgentFlags.forEach( function( agentFlag )
	{
		var strID = 'appreview_claim_flag' + agentFlag.flag;
		var $Checkbox = $J( '<input/>', { type: 'checkbox', id: strID, value: agentFlag.flag } );
		$Checkbox.on( 'change', function()
		{
			var nFlags = 0;
			$FlagsRow.find( 'input:checked' ).each( function() { nFlags |= parseInt( this.value, 10 ); } );
			rgFilters.app_details_flags = nFlags;
			RefreshCounts();
		});

		$FlagsRow.append( $J( '<div/>', { 'class': 'checkbox_container' } ).append( $Checkbox, $J( '<label/>', { 'for': strID } ).append( CreateLabelWithCount( agentFlag.label, null, agentFlag.flag ) ) ) );
	});
	$Content.append( $FlagsRow );

	// tickets left after every filter, i.e. what Claim Tickets picks from, and how long the oldest of them has waited
	// show "..." until we know the actual numbers
	var $Available = $J( '<span/>', { 'class': 'appreview_claim_count', text: '\u2026' } );
	var $OldestWait = $J( '<span/>', { 'class': 'appreview_claim_count', text: '\u2026' } );
	var $OldestLastSubmission = $J( '<span/>', { 'class': 'appreview_claim_count', text: '\u2026' } );
	$Content.append( $J( '<div/>', { 'class': 'appreview_claim_summary' } ).append(
		$J( '<div/>' ).append( $J( '<span/>', { text: 'Available to claim: ' } ), $Available ),
		$J( '<div/>' ).append( $J( '<span/>', { text: 'Longest waiting: ' } ), $OldestWait ),
		$J( '<div/>' ).append( $J( '<span/>', { text: 'Oldest submission: ' } ), $OldestLastSubmission )
	) );

	// Claim Tickets is disabled until the counts say there's something to claim with the selected filters
	var $ClaimButton = $J();
	var bCanClaim = false;
	function SetCanClaim( bEnabled )
	{
		bCanClaim = bEnabled;
		$ClaimButton.toggleClass( 'btn_disabled', !bEnabled ).css( 'pointer-events', bEnabled ? '' : 'none' );
	}

	// label the claim button with how many tickets a claim will take: the matching total, capped at the agent's claim_count
	// setting (the support server's per claim max, from the AjaxGetAppReviewDataForCategory response). null = unknown, plain Claim Tickets label
	function SetClaimButtonCount( nMatching, nClaimCount )
	{
		var strLabel = 'Claim Tickets';
		if ( nMatching !== null )
		{
			var nToClaim = nClaimCount > 0 ? Math.min( nMatching, nClaimCount ) : nMatching;
			strLabel = ( nToClaim == 1 ? 'Claim %s Ticket' : 'Claim %s Tickets' ).replace( /%s/, nToClaim );
		}
		$ClaimButton.children( 'span' ).text( strLabel );
	}

	// re-query counts for the current selection; only the latest request updates the dialog
	var nLatestRequest = 0;
	var bFixedCountsLoaded = false;
	function RefreshCounts()
	{
		var nRequest = ++nLatestRequest;
		$Content.addClass( 'loading' );

		$J.ajax({
			type: 'GET',
			url: 'https://help.steampowered.com/ticketmaster/AjaxGetAppReviewDataForCategory/',
			data: $J.extend( { category: ulCategoryID }, rgFilters )
		})
		.fail( function()
		{
			if ( nRequest != nLatestRequest )
				return;

			$Content.find( bFixedCountsLoaded ? '.appreview_claim_count' : '.appreview_claim_count, .appreview_claim_count_fixed' ).text( '?' );

			// counts unknown, let the claim try (it reports if nothing matched)
			SetCanClaim( true );
			SetClaimButtonCount( null );
		})
		.done( function( data )
		{
			if ( nRequest != nLatestRequest )
				return;

			$Content.find( bFixedCountsLoaded ? '.appreview_claim_count[data-count-key]' : '[data-count-key]' ).each( function()
			{
				$J( this ).text( data[ $J( this ).attr( 'data-count-key' ) ] || 0 );
			});
			bFixedCountsLoaded = true;

			var mapFlagCounts = {};
			( data.per_app_details_flag || [] ).forEach( function( perFlag ) { mapFlagCounts[ perFlag.flag ] = perFlag.tickets_waiting; } );
			$Content.find( '.appreview_claim_count[data-flag]' ).each( function()
			{
				$J( this ).text( mapFlagCounts[ $J( this ).attr( 'data-flag' ) ] || 0 );
			});

			$Available.text( data.total_matching_filters || 0 );
			SetCanClaim( data.total_matching_filters > 0 );
			SetClaimButtonCount( data.total_matching_filters || 0, data.claim_count || 0 );
			$OldestWait.text( data.total_matching_filters ? '%s days'.replace( /%s/, ( ( data.oldest_wait_seconds || 0 ) / 86400 ).toFixed( 1 ) ) : '-' );
			$OldestLastSubmission.text( data.oldest_last_submission_seconds ? '%s days'.replace( /%s/, ( data.oldest_last_submission_seconds / 86400 ).toFixed( 1 ) ) : '-' );
		})
		.always( function()
		{
			if ( nRequest == nLatestRequest )
				$Content.removeClass( 'loading' );
		});
	}

	var strTitle = 'Select %s to Claim'.replace( /%s/, strCategoryName );
	var Modal = ShowConfirmDialog( strTitle, $Content, 'Claim Tickets', 'Cancel' );

	// the modal is a native <dialog>, whose showModal() focuses the first focusable element (the first app details flag
	// checkbox) and draws a focus outline on it. Nothing should look selected when the dialog opens
	if ( $Content.has( document.activeElement ).length )
		document.activeElement.blur();

	// first newmodal button is the OK (Claim Tickets) button, see ShowConfirmDialog
	$ClaimButton = Modal.GetContent().find( '.newmodal_buttons' ).children().first();
	SetCanClaim( false );

	Modal.done( function()
	{
		// Enter still resolves the dialog when the button is disabled
		if ( !bCanClaim )
			return;

		ClaimTickerCategoryHelper( elButton, ulCategoryID, 'https://help.steampowered.com/ticketmaster/AjaxClaimTicketCategory/', strCategoryName, bRequestElevated, 'An error occurred while retrieving %s tickets. Please try again.', 'There are no pending %s tickets matching the selected filters. Please change the filters or select another category.', {
			app_testing_review_level: rgFilters.app_testing_review_level,
			app_testing_submission_status: rgFilters.app_testing_submission_status,
			required_app_details_flags: rgFilters.app_details_flags
		} );
	});

	RefreshCounts();
	return false;
}

function ClaimTickerCategoryForReview( elButton, ulCategoryID, strCategoryName, bRequestElevated )
{
	return ClaimTickerCategoryHelper( elButton, ulCategoryID, 'https://help.steampowered.com/ticketmaster/AjaxClaimTicketCategoryForReview/', strCategoryName, false, 'An error occurred while retrieving %s tickets for review. Please try again.', 'There are no more tickets in %s waiting for review. Please select another category.' )
}

function ClaimPreapprovalType( elButton, eType, strTypeName )
{
	// replace with throbber, save old html
	var $Button = $J( elButton );
	var $Throbber = $J( "<div class=\"throbber\">\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t<\/div>" );
	var oldHTML = $Button.html();
	$Button.html( $Throbber );
	$Throbber.addClass( 'loading' );

	// disable all buttons
	$Button.closest( '.ticker_buckets' ).find( '.ticker_bucket_claim' ).css( 'pointer-events', 'none' );

	$J.ajax({
		type: "POST",
		url: 'https://help.steampowered.com/ticketmaster/AjaxClaimPreapprovalType/',
		data: {
			line_item_type: eType
		}
	})
		.fail( function( xhr )
		{
			ShowAlertDialog( 'Ticketmaster', 'An error occurred while retrieving %s tickets. Please try again.'.replace( /%s/, strTypeName ) ).done( function() { location.reload(); } );
		})
		.done( function( data )
		{
			if ( data.success == 1 )
			{
				location.reload();
			}
			else
			{
				ShowAlertDialog( 'Ticketmaster', 'An error occurred while retrieving %s tickets. Please try again.'.replace( /%s/, strTypeName ) ).done( function() { location.reload(); } );
			}
		})
		.always( function( data )
		{
			$Button.html( oldHTML );
			$Button.closest( '.ticker_buckets' ).find( '.ticker_bucket_claim' ).css( 'pointer-events', 'auto' );
		});

	return false;
}

function SubmitFormAndCallFunction( form , fnFunction )
{
	var $Form = $J( form );
	$Form.find( 'button' ).addClass( 'btn_disabled' ).prop( 'disabled', true );

	$J.ajax({
		type: $Form.attr( 'method' ),
		url: $Form.attr( 'action' ),
		data: $Form.serialize()
	})
	.fail( function( xhr )
	{
		ShowAlertDialog( 'Ticketmaster', 'An error occurred while submitting your response. Please try again.' );
	})
	.done( fnFunction )
	.always( function()
	{
		$Form.find( 'button' ).removeClass( 'btn_disabled' ).prop( 'disabled', false );
	});

}

function SubmitFormAndReload( form )
{
	SubmitFormAndCallFunction( form, function(data) { location.reload(); } );
}

function SubmitFormAndRedirect( form, funcDataToUrl )
{
	SubmitFormAndCallFunction( form, function (data) { document.location = funcDataToUrl(data); } );
}


function SubmitFormAndCallFunction_WaitDialog( form, strHeader, strWaiting, strError, fFunction )
{
	var $Form = $J( form );
	var $WaitDialog = ShowBlockingWaitDialog( strHeader, strWaiting );

	var bSuccess = false;

	$J.ajax({
		type: $Form.attr( 'method' ),
		url: $Form.attr( 'action' ),
		data: $Form.serialize()
	})
	.fail( function( xhr )
	{
		var jsonError = null;
		if ( xhr.responseText )
			jsonError = jQuery.parseJSON( xhr.responseText );

		if ( jsonError && jsonError.error && jsonError.eresult )
		{
			var strErrorMsg = jsonError.error + '<br>EResult: ' + jsonError.eresult;
			ShowAlertDialog( 'Ticketmaster', strErrorMsg );
		}
		else
		{
			ShowAlertDialog( 'Ticketmaster', strError );
		}
	})
	.done( function()
	{
		bSuccess = true;
	})
	.always( function()
	{
		$WaitDialog.Dismiss();
		if ( bSuccess )
		{
			fFunction();
		}
	})
}

function SubmitFormAndCallFunction_CustomDialog( strDialogID, strHeader, strWaiting, strError, fFunction )
{
	var $DialogContents = $J( strDialogID );
	var $OriginalParent = $DialogContents.parent();
	var $Dialog = ShowConfirmDialog( strHeader, $DialogContents.show(), 'Submit', 'Cancel' )
	.done( function()
	{
		var $Form = $DialogContents.find( 'form' );
		SubmitFormAndCallFunction_WaitDialog( $Form, strHeader, strWaiting, strError, fFunction );
	}).always( function() {
		$OriginalParent.append( $DialogContents.hide() );
	});

	$Dialog.GetContent().find( 'form input[type="text"], form textarea' ).first().focus();
}

function SubmitFormAndReload_WaitDialog( form, strHeader, strWaiting, strError )
{
	SubmitFormAndCallFunction_WaitDialog( form, strHeader, strWaiting, strError,
		function( data )
		{
			var $Form = $J( form );
			if ( $Form.data( 'next' ) )
				document.location = $Form.data( 'next' );
			else
				location.reload();
		});
}

function SubmitFormAndReload_ConfirmDialog( form, strDialog, strHeader, strWaiting, strError )
{
	var $Dialog = ShowConfirmDialog( strHeader, strDialog, 'Submit', 'Cancel' )
	.done( function()
	{
		SubmitFormAndReload_WaitDialog( form, strHeader, strWaiting, strError );
	});
}

function ShowCustomAlertDialog( strDialogID, strHeader )
{
	var $DialogContents = $J( strDialogID ).clone();
	var $Dialog = ShowAlertDialog( strHeader, $DialogContents.show() );
}

function SubmitFormAndReload_CustomDialog( strDialogID, strHeader, strWaiting, strError )
{

	SubmitFormAndCallFunction_CustomDialog( strDialogID, strHeader, strWaiting, strError, function( data )
	{
		var $Form = $J( strDialogID ).find( 'form' );
		if ( $Form.data( 'next' ) )
			document.location = $Form.data( 'next' );
		else
			location.reload();
	});
}


function TranslateHelpRequest( strHelpRequestReference, strFrom )
{
	$J.ajax({
		type: "POST",
		url: "https://help.steampowered.com/ticketmaster/AjaxTranslateHelpRequest",
		data: { reference_code: strHelpRequestReference, from: strFrom },
		dataType: "json"
	}).done( function( result )
	{
		// If we succeeded then stick the translation in, otherwise give an error
		location.reload();
	}).fail(function( result )
	{
		ShowAlertDialog( 'Failed to translate help request', 'Failed to translate help request', 'OK' );
	});
}

function ShowEditMessageBox( strEditContainerID )
{
	$J( strEditContainerID ).slideDown(); //show the edit message dialog for the appropriate message
	$J( strEditContainerID ).prev( '.ticket_msg_body').slideUp();
}

function CloseEditMessageBox( element )
{
	$J( element ).slideUp();
	$J( element ).prev( '.ticket_msg_body' ).slideDown();
}

function ShowTicketControls()
{
	$J( '.ticket_msg_controls' ).slideDown();
	$J( '#show_ticket_controls' ).slideUp();
}

function SubmitReplyForm( form, bHeldTicket = false )
{
	// if ticket is held, want to prompt for changing state
	var $HeldDialog = $J( '#held_ticket_form' );
	var strExtraParams = '';
	if ( bHeldTicket )
	{
		var $DialogContents = $HeldDialog.clone();
		var $Dialog = ShowConfirmDialog( 'Ticketmaster', $DialogContents.show(), 'Submit', 'Cancel' )
		$Dialog.done( function()
		{
			var strSerialized = $DialogContents.first().serialize();
			SubmitReplyForm_Internal( form, strSerialized );
		});

		return;
	}

	SubmitReplyForm_Internal( form, '' );
}

// ⭈⭊ around report items and >>> <<< around a quick text's optional text, for the agent to fill in, keep or remove before
// a reply or the store page review Pass/Fail response is sent
var g_regexUnresolvedResponseMarkers = /[⭈⭊]|>>>|<<</u;

function SubmitReplyForm_Internal( form, extraFormData )
{
	var $Form = $J( form );
	var strReply = ConvertEditableContentToBBCode( $Form.find( 'div[name=reply_body]' )[0] );

	var regexReplacementText = /(?:^|\p{Po}| )#[\w\-]+(?: |\p{Po}|$)/iu;

	if ( regexReplacementText.exec( strReply ) )
	{
		ShowAlertDialog( 'Ticketmaster', 'There is still incomplete replacement text in your reply.  Please remove or correct the replacement text.' );
		return;
	}

	if ( g_regexUnresolvedResponseMarkers.test( strReply ) )
	{
		ShowAlertDialog( 'Ticketmaster', 'There is still incomplete replacement text in your reply.  Please remove or correct the replacement text.' );
		return;
	}

		$Form.find( 'button' ).addClass( 'btn_disabled' ).prop( 'disabled', true );

		//var strData = $Form.serialize() + "&" + $J.param( { reply_body: strReply } );
	var fd = new FormData( $Form[0] );
	fd.append( 'reply_body', strReply );
	if ( extraFormData )
	{
		var vars = extraFormData.split('&');
		for (var i = 0; i < vars.length; i++)
		{
			var pair = vars[i].split( '=' );
			fd.append( decodeURIComponent( pair[0] ), decodeURIComponent( pair[1] ) );
		}
	}

    // do we have files to upload?
    var $FileList = $Form.find('ul.attached_file_list').children();
    $FileList.each( function() {
        fd.append( 'attachments[]', $J(this).data('file') );
    });

	$J.ajax({
		type: $Form.attr( 'method' ),
		url: $Form.attr( 'action' ),
		data: fd,
        processData: false,
        contentType: false
	})
	.fail( function( xhr )
	{
		ShowAlertDialog( 'Ticketmaster', 'An error occurred while submitting your response. Please try again.' );
	})
	.done( function( data )
	{
		if ( data.eresult == 1 )
		{
			if ( typeof StopAndClearSaveDraft !== "undefined" )
				StopAndClearSaveDraft( 'reply_text' );

			if ( $Form.data( 'next' ) )
				document.location = $Form.data( 'next' );
			else
				location.reload();
		}
		else if ( data.eresult == 93 )
		{
			ShowConfirmDialog( 'Ticketmaster', 'A new message has been submitted to this help request since you last refreshed this page.  You should refresh your page first before responding.', 'Refresh Help Request', 'Cancel', 'Send My Response Anyways' )
			.done( function( strButton )
			{
				if ( strButton == 'OK' )
				{
					location.reload();
				}
    			else if ( strButton == 'SECONDARY' )
    			{
					$Form.find( 'input[name="refresh_messageid"]' ).remove();
					SubmitReplyForm( form );
    			}
			})
		}
		else if ( data.eresult == 99 )
		{
			ShowAlertDialog( 'Ticketmaster', 'There was an error sending email.' );
		}
		else if ( data.eresult == 8 )
		{
			ShowAlertDialog( 'Ticketmaster', 'There was an error due to an invalid parameter.' );
		}
		else if ( data.eresult == 15 )
		{
			ShowAlertDialog( 'Ticketmaster', 'Access was denied.' );
		}
		else
		{
			ShowAlertDialog( 'Ticketmaster', 'An error occurred while submitting your response. Please try again.' );
		}
	})
	.always( function()
	{
		$Form.find( 'button' ).removeClass( 'btn_disabled' ).prop( 'disabled', false );
	});
}

function SubmitReview( form )
{
	console.log( 'Submit review' );
	var $Form = $J( form );
	var strData = $Form.serialize();

	var elState = $Form.find("input[name='state']:checked");
	if ( !elState.length )
	{
		// No state selected
		ShowAlertDialog( 'Ticketmaster', 'Please choose a review state.' );
	}
	else if ( $Form.find("textarea").val() == '' && elState.val() == 2 )
	{
		// No comment on mishandled ticket
		ShowAlertDialog( 'Ticketmaster', 'Negative reviews require a comment.' );
	}
	else
	{
		$J.ajax({
			type: $Form.attr( 'method' ),
			url: $Form.attr( 'action' ),
			data: strData
		})
			.fail( function( xhr )
			{
				ShowAlertDialog( 'Ticketmaster', 'An error occurred while submitting your response. Please try again.' );
			})
			.done( function( data )
			{
				if ( data.eresult == 1 )
				{
						location.reload();
				}
				else
				{
					ShowAlertDialog( 'Ticketmaster', 'An error occurred while submitting your response. Please try again.' );
				}
			});
	}
}

function ShowAddFeedbackDialog( strAgentName, targettype, targetid, bUpvoted, bUrgent, strComment )
{
	var strHeader = 'Add Feedback';
	var strWaiting = 'Updating Ticket';
	var strError = 'Failed to add feedback';

	var $DialogContents = $J( '#request_addfeedback_dialog' ).clone();
	var $Form = $DialogContents.find( 'form' );
	$Form.find( '.agent_name' ).text( strAgentName );
	$Form.find( 'input[name="targettype"]' ).val(targettype);
	$Form.find( 'input[name="targetid"]' ).val( targetid );
	$Form.find( 'input[name="upvoted"]' ).prop( 'checked', bUpvoted );
	$Form.find( 'textarea[name="comment"]' ).val( strComment );
	$Form.find( 'input[name="urgent"]' ).prop( 'checked', bUrgent );

	var $Dialog = ShowConfirmDialog( strHeader, $DialogContents.show(), 'Submit', 'Cancel' )
		.done( function()
		{
			var $Form = $DialogContents.find( 'form' );

			SubmitFormAndReload_WaitDialog( $Form, strHeader, strWaiting, strError );
		});

	$Dialog.GetContent().find( 'form input[type="text"], form textarea' ).first().focus();
}

function SetFeedback( strHelpRequestReference, targettype, targetid, bUpvoted, strComment )
{
	$J.ajax({
		type: "POST",
		url: "https://help.steampowered.com/ticketmaster/AjaxAddFeedback/",
		data: {
			reference_code: strHelpRequestReference,
			targettype: targettype,
			targetid: targetid,
			upvoted: bUpvoted,
			comment: strComment
		}
	})
		.fail( function( xhr )
		{
			console.log( xhr );
			ShowAlertDialog( 'Ticketmaster', '#Help_AddFeedback_Error' ).done( function() { location.reload(); } );
		})
		.done( function( data )
		{
			location.reload();
		});

}

function ShowRejectFeedbackDialog( strHelpRequestReference, feedbackid, strMessageAgentName, strFeedbackAgentName )
{
	var strHeader = 'Reject Feedback';
	var strWaiting = 'Updating Ticket';
	var strError = 'Failed to reject feedback';
	var strContents = 'Reject feedback from <span class="feedback_agent_name"></span>. Your comment here will be returned to <span class="feedback_agent_name"></span> and their feedback will never be visible to <span class="message_agent_name"></span>. A comment is required.';

	var $DialogContents = $J( '#request_approvefeedback_dialog' ).clone();
	var $Form = $DialogContents.find( 'form' );
	$Form.find( '.ticket_msg_reply_header').html( strContents );
	$Form.find( '.feedback_agent_name' ).text( strFeedbackAgentName );
	$Form.find( '.message_agent_name' ).text( strMessageAgentName );
	$Form.find( 'input[name="desired_state"]' ).val( 2 );
	$Form.find( 'input[name="reference_code"]' ).val( strHelpRequestReference );
	$Form.find( 'input[name="feedbackid"]' ).val( feedbackid );

	var $Dialog = ShowConfirmDialog( strHeader, $DialogContents.show(), 'Submit', 'Cancel' )
		.done( function()
		{
			var $Form = $DialogContents.find( 'form' );

			SubmitFormAndReload_WaitDialog( $Form, strHeader, strWaiting, strError );
		});

	$Dialog.GetContent().find( 'form input[type="text"], form textarea' ).first().focus();
}

function ShowApproveFeedbackForCoachingDialog( strHelpRequestReference, feedbackid, strMessageAgentName, strFeedbackAgentName )
{
	var strHeader = 'Approve for Coaching';
	var strWaiting = 'Updating Ticket';
	var strError = 'An error occurred attempting to approve this feedback. Please try again.';
	var strContents = 'Approve feedback from <span class="feedback_agent_name"></span> for coaching. Your optional comment here will be displayed to <span class="message_agent_name"></span> in a special section on their feedback page and will remain until acknowledged.';

	var $DialogContents = $J( '#request_approvefeedback_dialog' ).clone();
	var $Form = $DialogContents.find( 'form' );
	$Form.find( '.ticket_msg_reply_header').html( strContents );
	$Form.find( '.feedback_agent_name' ).text( strFeedbackAgentName );
	$Form.find( '.message_agent_name' ).text( strMessageAgentName );
	$Form.find( 'input[name="desired_state"]' ).val( 6 );
	$Form.find( 'input[name="reference_code"]' ).val( strHelpRequestReference );
	$Form.find( 'input[name="feedbackid"]' ).val( feedbackid );

	var $Dialog = ShowConfirmDialog( strHeader, $DialogContents.show(), 'Submit', 'Cancel' )
		.done( function()
		{
			var $Form = $DialogContents.find( 'form' );

			SubmitFormAndReload_WaitDialog( $Form, strHeader, strWaiting, strError );
		});

	$Dialog.GetContent().find( 'form input[type="text"], form textarea' ).first().focus();
}

function ApproveFeedback( strHelpRequestReference, feedbackID, eState )
{
	$J.ajax({
		type: "POST",
		url: "https://help.steampowered.com/ticketmaster/AjaxApproveFeedback/",
		data: {
			reference_code: strHelpRequestReference,
			feedbackid: feedbackID,
			desired_state: eState
		}
	})
		.fail( function( xhr )
		{
			console.log( xhr );
			ShowAlertDialog('Ticketmaster', 'An error occurred attempting to approve this feedback. Please try again.' ).done( function() { location.reload(); } );
		})
		.done( function( data )
		{
			location.reload();
		} );
}

function AcknowledgeFeedback( strHelpRequestReference, feedbackID, eCurrentState )
{
	$J.ajax({
		type: "POST",
		url: "https://help.steampowered.com/ticketmaster/AjaxAcknowledgeFeedback/",
		data: {
			reference_code: strHelpRequestReference,
			feedbackid: feedbackID,
			current_state: eCurrentState
		}
	})
		.fail( function( xhr )
		{
			console.log( xhr );
			ShowAlertDialog('Ticketmaster', 'An error occurred attempting to approve this feedback. Please try again.' ).done( function() { location.reload(); } );
		})
		.done( function( data )
		{
			location.reload();
		} );
}

function ShowChangeAppDialog( strAppName, unAppID )
{
    var strHeader = 'Change App';
    var strWaiting = 'Updating Ticket';
    var strError = 'Failed to load app list';

    var $DialogContents = $J( '#request_appid_dialog' ).clone();
    var $Dialog = ShowConfirmDialog( strHeader, $DialogContents.show(), 'Submit', 'Cancel' )
    .done( function()
    {
        var $Form = $DialogContents.find( 'form' );

                unAppID = $Form.find( 'input[name="appid"]' ).val();
        strAppName = $Form.find( 'input[name="app_name"]' ).val();

        if ( unAppID == 0 )
        {
            ShowAlertDialog( strHeader, 'Please select a different app.' ).done( function()
            {
                ShowChangeAppDialog( strAppName, unAppID );
            });

            return;
        }

                SubmitFormAndReload_WaitDialog( $Form, strHeader, strWaiting, strError );
    });

    InitAutoComplete( $Dialog.GetContent().find( 'input[name="app_name"]'), AppNameAutoComplete, AppNameSelected );
    $Dialog.GetContent().find( 'form input[type="text"], form textarea' ).first().focus();
}

function AppNameAutoComplete( $Input, strSearch, fnSetContents )
{
    $J.ajax({
        type: "POST",
        url: "https://help.steampowered.com/ticketmaster/AjaxSearchForAppByName",
        data: { partial: strSearch }
    })
        .fail( function( xhr )
        {
            ShowAlertDialog( 'Ticketmaster', 'Failed to load app list' );
        })
        .done( function( data )
        {
            // build results
            var $Results = $J();
            if ( data.matches )
            {
                for ( var i = 0; i < data.matches.length; i++ )
                {
                    $Results = $Results.add( '<div class="agent_name" data-suggestion="' + data.matches[i].app_name + '" data-appid="' + data.matches[i].appid + '">' + data.matches[i].app_name + '</div>' );
                }
            }

            fnSetContents( $Results );
        });
}

function AppNameSelected( $Input, $Selection )
{
    var unAppID = 0;
    if ( $Selection != null )
        unAppID = $Selection.data( 'appid' );

    $Input.closest( 'form' ).find( "input[name='appid']" ).val( unAppID );
}

function AppNameSelectedForQuickTextEditor( $Input, $Selection )
{
	var unAppID = 0;
	if ( $Selection != null )
		unAppID = $Selection.data('appid');

	$Input.prev( 'input[name="appid[]"]' ).val( unAppID );
}

function ShowAssignDialog( strAgentName, nAgentAccountID, strNote )
{
	var strHeader = 'Change Assignment';
	var strWaiting = 'Updating Ticket';
	var strError = 'Failed to assign ticket. Please try again.';

	var $DialogContents = $J( '#assign_dialog' ).clone();
	var $Dialog = ShowConfirmDialog( strHeader, $DialogContents.show(), 'Submit', 'Cancel' )
	.done( function()
	{
		var $Form = $DialogContents.find( 'form' );

				nAgentAccountID = $Form.find( 'input[name="agent_accountid"]' ).val();
		strAgentName = $Form.find( 'input[name="agent_name"]' ).val();
		strNote = $Form.find( 'textarea[name="note_body"]' ).val();

		if ( nAgentAccountID == 0 )
		{
			ShowAlertDialog( strHeader, 'Please choose a support agent.' ).done( function()
			{
				ShowAssignDialog( strAgentName, nAgentAccountID, strNote );
			});

			return;
		}

				SubmitFormAndReload_WaitDialog( $Form, strHeader, strWaiting, strError );
	});

		var $Contents = $Dialog.GetContent();
	var $Form = $Contents.find( 'form' );
	if ( strAgentName )
		$Form.find( 'input[name="agent_name"]' ).val( strAgentName );

	if ( nAgentAccountID )
		$Form.find( 'input[name="agent_accountid"]' ).val( nAgentAccountID );

	if ( strNote )
		 $Form.find( 'textarea[name="note_body"]' ).val( strNote );


	InitAutoComplete( $Dialog.GetContent().find( 'input[name="agent_name"]'), AgentNameAutoComplete, AgentNameSelected );
	$Dialog.GetContent().find( 'form input[type="text"], form textarea' ).first().focus();
}

function AgentNameAutoComplete( $Input, strSearch, fnSetContents )
{
	$J.ajax({
		type: "POST",
		url: "https://help.steampowered.com/ticketmaster/AjaxSearchForAgentByName",
		data: { partial: strSearch }
	})
	.fail( function( xhr )
	{
		ShowAlertDialog( 'Ticketmaster', 'Failed to load user list' );
	})
	.done( function( data )
	{
		// build results
		var $Results = $J();
		if ( data.matches )
		{
			for ( var i = 0; i < data.matches.length; i++ )
			{
				$Results = $Results.add( '<div class="agent_name" data-suggestion="' + data.matches[i].full_name + '" data-accountid="' + data.matches[i].accountid + '">' + data.matches[i].full_name + '</div>' );
			}
		}

		fnSetContents( $Results );
	});
}

function AgentNameSelected( $Input, $Selection )
{
	var unAccountID = 0;
	if ( $Selection != null )
		unAccountID = $Selection.data( 'accountid' );

	$Input.closest( 'form' ).find( "input[name='agent_accountid']" ).val( unAccountID );
}

function InsertQuickText( elButton, strText, unQuickTextID, bRequiresUpdate )
{
    var fnInsert = function()
    {
		var $Form = $J( elButton ).closest( 'form' );
		var $TextArea = $Form.find( '#reply_text' );

		var $AutoComplete = $TextArea.data( 'textautocomplete' );
		$AutoComplete.InsertTextAndFocus( strText );
		if ( unQuickTextID != -1 )
			$Form.find( 'input[name="quicktext_id"]' ).val( unQuickTextID );
    };

    var fnInsertEnglish = function( cancel )
    {
		// if close button, do nothing.
		if ( !cancel )
			return;

        $J.ajax({
    		type: "GET",
            url: "https://help.steampowered.com/ticketmaster/AjaxGetQuickText/",
            data: "id="+unQuickTextID
    	})
    	.fail( function( xhr )
    	{
    		ShowAlertDialog( "Get Quick Text", "There was an error loading the Quick Text." );
    	})
    	.done( function( data )
    	{
    		InsertQuickText( elButton, data.quicktext.content.content, data.quicktext.quicktext_id, false );
    	});
    }

    if ( bRequiresUpdate )
    {
        var strLink = '<a target="_blank" href="https://help.steampowered.com/ticketmaster/editquicktext?id='+unQuickTextID+'">'+elButton.textContent+'</a>';
        var $Dialog = ShowConfirmDialog( 'Out of date', strLink + ' is out of date.', 'Use it anyway', 'Use English' )
        	.done( fnInsert )
        	.fail( fnInsertEnglish );
    }
    else
    {
        fnInsert();
    }
}

function PerformTicketAction( elSelect )
{
	var $Select = $J( elSelect );
	var strSelected = $Select.val();
	$Select.val( '--' );

	if ( strSelected == 'release' )
	{
		var strHeader = 'Release Ticket';
		var strUpdate = 'Updating Ticket';
		var strFailed = 'Failed to release ticket. Please try again.';
		SubmitFormAndReload_WaitDialog( '#release_form', strHeader, strUpdate, strFailed );
	}
	else if ( strSelected == 'assign' )
	{
		ShowAssignDialog();
	}
	else if ( strSelected == 'close' )
	{
		var strCloseTicket = 'Close Ticket';
		var strCloseConfirm = 'Are you sure you want to close this ticket?';
		var strCloseSendMessage = '';
		if ( $J('[contenteditable]').text() )
		{
			strCloseSendMessage = 'Close and send my response'
		}
		var $Dialog = ShowConfirmDialog( strCloseTicket, strCloseConfirm, strCloseTicket, 'Cancel', strCloseSendMessage )
		.done( function( andSend )
		{
			if ( andSend == 'SECONDARY' )
			{
				SubmitReplyForm_Internal( $J( '.RespondToTicketForm' ), 'close=1' );
			}
			else
			{
				var $Form = $J( '#close_form' );
				var strUpdate = 'Updating Ticket';
				var strFailed = 'Failed to close ticket. Please try again.';
				SubmitFormAndReload_WaitDialog( $Form, strCloseTicket, strUpdate, strFailed );
			}

		});
	}
	else if ( strSelected == 'issuecooldown' || strSelected == 'issuecooldownlong' )
	{
		var bLong = false;
		if ( strSelected == 'issuecooldownlong' )
			bLong = true;

		var strIssueCooldown = bLong ? 'Issue Cooldown (90d)' : 'Issue Cooldown (30d)';
		var strConfirm = bLong ? 'Are you sure you want to prevent this user submitting new help requests (excluding refunds) for 90 days?' : 'Are you sure you want to prevent this user submitting new help requests (excluding refunds) for 30 days?';

		var strIssueCooldownAndClose = 'Issue and close ticket';
		var strCloseSendMessage = '';
		if ( $J('[contenteditable]').text() )
		{
			strCloseSendMessage = 'Issue, send response, and close ticket';
		}
		var $Dialog = ShowConfirmDialog( strIssueCooldown, strConfirm, strIssueCooldownAndClose, 'Cancel', strCloseSendMessage )
		.done( function( andSend )
		{
			if ( andSend == 'SECONDARY' )
			{
				SubmitReplyForm_Internal( $J( '.RespondToTicketForm' ), 'issue_cooldown=1&close=1' );
			}
			else
			{
				var $Form = $J( '#close_form' );
				$Form.find( 'input[name="issue_cooldown"]' ).val( "1" );
				var strUpdate = 'Updating Ticket';
				var strFailed = 'Failed to close ticket. Please try again.';
				SubmitFormAndReload_WaitDialog( $Form, strIssueCooldown, strUpdate, strFailed );
			}

		});
	}
	else if ( strSelected == 'markheld' || strSelected == 'removeholdticket' )
	{
		var strHeader = 'Hold Ticket';
		var strUpdate = 'Updating Ticket';
		var strFailed = 'Failed to mark ticket as held. Please try again.';
		if ( $J('[contenteditable]').text() && strSelected == 'markheld' )
		{
            var $HeldDialog = $J( '#held_ticket_form' );
            var $DialogContents = $HeldDialog.clone();
            var $Dialog = ShowConfirmDialog( 'Ticketmaster', $DialogContents.show(), 'Submit', 'Cancel' )
            $Dialog.done( function()
            {
                var strSerialized = $DialogContents.first().serialize();
                if ( $DialogContents.find( 'input[name="held_ticket"]:checked' ).val() != 'hold_no_response' )
                {
                    SubmitReplyForm_Internal( $J('.RespondToTicketForm'), strSerialized );
                }
                else
                {
                    SubmitFormAndReload_WaitDialog('#togglemarkheld_form', strHeader, strUpdate, strFailed);
                }
            });
		}
		else
		{
			SubmitFormAndReload_WaitDialog('#togglemarkheld_form', strHeader, strUpdate, strFailed);
		}
	}
	else if ( strSelected == 'waitingforuser' || strSelected == 'waitingforagent' )
	{
		// update form
		var $Form = $J( '#changestate_form' );
		$Form.find( 'input[name="new_state"]' ).val( strSelected );

		var strHeader = 'Changing Ticket State';
		var strUpdate = 'Updating Ticket';
		var strFailed = 'Failed to change ticket state. Please try again.';
		SubmitFormAndReload_WaitDialog( '#changestate_form', strHeader, strUpdate, strFailed );
	}
}

function SetSearchHistoryState( $Form, strSearchParams )
{
	var strURL = location.protocol + '//' + location.host + location.pathname + '?' + strSearchParams;
	history.replaceState( {}, "Ticket Search", strURL );
}

function SearchForTickets( elForm, $SearchContents, strSort, nPage )
{
	var $Form = $J( elForm );
	$Form.find( 'button' ).addClass( 'btn_disabled' ).prop( 'disabled', true );

		var rgRawParams = $Form.serializeArray();
	var rgParams = [];
	for ( var i = 0; i < rgRawParams.length; i++ )
	{
						if ( rgRawParams[i].value && (rgRawParams[i].value != 0 || rgRawParams[i].name == 'languages[]' || rgRawParams[i].name == 'escalation_level[]') && rgRawParams[i].name != 'quicktext' )
		{
			rgParams.push( rgRawParams[i] );
		}
	}

	var strSearchParams = $J.param( rgParams ) + "&" + $J.param( { sort: strSort, page: nPage }  );
	SetSearchHistoryState( $Form, strSearchParams );

	var $Throbber = $J( "<div class=\"throbber\">\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t<\/div>" );
	$SearchContents.html( $Throbber );
	$Throbber.addClass( 'loading' );

	$J.ajax({
		type: $Form.attr( 'method' ),
		url: $Form.attr( 'action' ),
		data: strSearchParams,
		dataType: "json"
	})
	.fail( function( xhr )
	{
		$SearchContents.html( '<div class="no_search_results">Search failed</div>' );

		if ( xhr && xhr.responseText )
		{
			var data = V_ParseJSON( xhr.responseText );
			if ( data && data.perf_data )
				$SearchContents.append( data.perf_data );
		}
	})
	.done( function( data )
	{
		$SearchContents.html( data.html );
		if ( data.perf_data )
			$SearchContents.append( data.perf_data );
	})
	.always( function()
	{
		$Form.find( 'button' ).removeClass( 'btn_disabled' ).prop( 'disabled', false );
	});
}

function GenerateQuickTextEditorLink( quicktext )
{
    return $J('<div class="qt_link"> <a href="https://help.steampowered.com/ticketmaster/editquicktext?id='+quicktext.quicktext_id+'">'+quicktext.title+'['+quicktext.button_text+']</a> </div>');
}

function GenerateQuickTextExport( quicktext )
{
	if ( $J( '#exportqt_' + quicktext.quicktext_id ).length )
	{
		return $J(); // already set to export
	}

	return $J('<div class="qt_link"> ' +
				'<a data-quicktextid="' + quicktext.quicktext_id + '"  data-title="' + quicktext.title + '" onclick="AddQuicktextForExport( this )" class="add_export_quicktext">+</a> ' +
				'<a target="_blank" href="https://help.steampowered.com/ticketmaster/editquicktext?id='+quicktext.quicktext_id+'">'+quicktext.title+'['+quicktext.button_text+']</a>' +
			'</div>');
}

function GenerateQuickTextInsertLink( quicktext )
{
    var link = '<div class="qt_link">' +
		' <a onclick="InsertQuickText(this, this.getAttribute(\'data-content\'),'+quicktext.quicktext_id+','+quicktext.requires_update+'); return false;" href="javascript:void(0);">'+quicktext.title+'['+quicktext.button_text+']</a>';
	if ( quicktext.fallback_language )
		link += ' <a onclick="InsertQuickText(this, this.getAttribute(\'data-content\'),'+quicktext.quicktext_id+', false ); return false;" href="javascript:void(0);">('+quicktext.fallback_language+')</a>';
	link += ' </div>';
	link = $J(link);
	if ( quicktext.fallback_language )
		link.find('a:last').attr( 'data-content', quicktext.content.agent_language );
	link.find('a:first').attr( 'data-content', quicktext.content.content );
	link.find('a').attr( 'data-help-tooltip', quicktext.content.agent_language );
	BindHelpTooltip( link.find('a') );
    return link;
}

function TicketDetailsSearchBoxKeyUp( event, strLanguage )
{
	var $Selected = $J( '#search_select > option:selected' );
	if ( $Selected.val() == 0 )
	{
		$J( '#escalation_level').show();
		QuickTextSearchBoxKeyUp( event, GenerateQuickTextInsertLink, strLanguage, 1 );
	}
	else if ( $Selected.val() == 1 )
	{
		$J( '#escalation_level').hide();
		SearchBoxKeyUp( event, DoFAQSearch, function( data )
		{
			var link = $J('<div class="qt_link"> <a onclick="InsertQuickText(this, this.getAttribute(\'data-content\'), -1, false); return false;" href="javascript:void(0);">'+data.agent_title+'</a> </div>');
			var url = '[url=https://help.steampowered.com/faqs/view/'+data.ref+']'+data.title+'[/url]';
			link.find('a').attr( 'data-content', url );
			return link;
		},
		strLanguage );
	}
	else if ( $Selected.val() == 2 )
	{
		$J( '#escalation_level').show();
		QuickTextSearchBoxKeyUp( event, GenerateQuickTextInsertLink, strLanguage, 2 );
	}
}

function SearchBoxKeyUp( event, searchFunction, funcLinkGenerator, strLanguage, nSearchType = 0 )
{
	// clear
	if( $J('#quicktext_search').val().length == 0 )
	{
		g_strRawQuicktextInput = "";
		$J("#qt_search").hide();
		return;
	}

	if ( event != null )
	{
		if ( event.which == 8 )
		{
			g_strRawQuicktextInput = g_strRawQuicktextInput.slice( 0, -1 );
		}
		else if ( event.which >= 32 && event.which < 127 )
		{
			g_strRawQuicktextInput += String.fromCharCode( event.which );
		}
	}

	var time_now_ms = $J.now();
	$J('#quicktext_search').data( 'last-keyup', time_now_ms );

	if ($J('.throbber').length == 0)
	{
		var $Throbber = $J( "<div class=\"throbber\">\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t<\/div>" );
		$J('#request_type_search').html($Throbber);
		$Throbber.addClass('loading');
	}
	$J("#qt_search").show();
	$J("#request_type_search").toggle( true );
	$J("#request_input_search").attr( 'checked', 'checked' );

	if ( event == null || event.which == 13 )
		searchFunction( time_now_ms, funcLinkGenerator, strLanguage, nSearchType );	// ENTER key triggers immediately
	else
		setTimeout( function() { searchFunction(time_now_ms, funcLinkGenerator, strLanguage, nSearchType ); }, 400 );
}

function QuickTextSearchBoxKeyUp( event, funcLinkGenerator, strLanguage, nSearchType )
{
	SearchBoxKeyUp( event, DoSearch, funcLinkGenerator, strLanguage, nSearchType )
}

function ReplacementSearchBoxKeyUp( event, funcLinkGenerator, strLanguage )
{
	SearchBoxKeyUp( event, DoReplacementSearch, funcLinkGenerator, strLanguage )
}

//nSearchType - unusued for now
function DoFAQSearch( last_key_up, funcLinkGenerator, strLanguage, nSearchType = 0 )
{
	// clear
	if( $J('#quicktext_search').val().length == 0 )
	{
		$J("#qt_search").hide();
		return;
	}

	if ( last_key_up != $J('#quicktext_search').data( 'last-keyup') )
		return;

	var strSearch = $J('#quicktext_search').val();
	$J.ajax({
		type: "GET",
		dataType: "json",
		url: "https://help.steampowered.com/ticketmaster/AjaxSearchFAQs",
		data: $J.param( {
			search: strSearch,
			language: strLanguage
		} )
	})
	.fail( function()
	{
		if ( strSearch != $J('#quicktext_search').val() )
			return;

		$J('#request_type_search').html( '<div class="qt_link">Search Error</div>' );
	})
	.done( function( data )
	{
		if ( strSearch != $J('#quicktext_search').val() )
			return;

		var result_div = $J('#request_type_search');
		var links = [];
		data.forEach(function ( faq )
		{
			links.push( funcLinkGenerator( faq ) );
		});
		if( data.length == 0 )
		{
			links.push( $J('<div class="' +
				'qt_link">No Quick Texts found</div>') );
		}
		result_div.empty();
		result_div.append( links );
	});
}

//nSearchType = 0 - no special behavior
//nSearchType = 1 - search only full quicktexts
//nSearchType = 2 - search only #replacements
function DoSearch( last_key_up, funcLinkGenerator, strLanguage, nSearchType = 0 )
{
	$J( '.help_tooltip' ).remove(); // remove any old tooltips.
    // clear
    if( $J('#quicktext_search').val().length == 0 )
    {
        $J("#qt_search").hide();
        return;
    }
    var eEscalationLevel = $J( '#escalation_level > option:selected' ).val();
    if ( last_key_up != $J('#quicktext_search').data( 'last-keyup') )
        return;

    var bIncludeContent = $J( '#include_content' ).is(':checked');

	var strSearch = $J('#quicktext_search').val();
    $J.ajax({
        type: "GET",
        url: "https://help.steampowered.com/ticketmaster/AjaxSearchQuicktexts/",
        data: {
            search: strSearch,
            altsearch: g_strRawQuicktextInput,
			escalation_level: eEscalationLevel,
            lang: strLanguage,
			bIncludeContent: bIncludeContent,
			nSearchType: nSearchType,
        }
    })
    .fail( function()
    {
		if ( strSearch != $J('#quicktext_search').val() )
			return;

        $J('#request_type_search').html( '<div class="qt_link">Search Error</div>' );
    })
    .done( function( data )
    {
		if ( strSearch != $J('#quicktext_search').val() )
			return;

        var result_div = $J('#request_type_search');
        var links = new Array();
        data.quicktext.forEach(function ( quicktext )
        {
            links.push( funcLinkGenerator( quicktext ) );
        });
        if( data.quicktext.length == 0 )
        {
            links.push( $J('<div class="qt_link">No Quick Texts found</div>') );
        }
        result_div.empty();
        result_div.append( links );
    });
}

function FindSimilarTickets( strReferenceCode, strTargetElementSelector )
{
	var $Target = $J( strTargetElementSelector );

	$Target.children('.similar_tickets_results').empty();
	$Target.addClass('waiting').show();

	$J.get( 'https://help.steampowered.com/ticketmaster/AjaxFindSimilarTickets/' + strReferenceCode )
	.done( function( data ) {
		$Target.children('.similar_tickets_results').html( data.html );
	}).fail( function() {
		ShowAlertDialog( "Find Similar Tickets", "There was an error loading similar tickets" );
	}).always( function() {
		$Target.removeClass('waiting');
	});
}

function RotateImage( image, direction )
{
    image.data('rotation', (image.data('rotation') + 90 * direction) % 360);
    ApplyImageTransform( image );

    var delta = (image.width() - image.height())/2;
    if (image.data('rotation') % 180 )
    {
        if (delta < 0)
            image.css({'margin-left': -delta});
        else
            image.css({'padding-top': delta});
    }
    else
    {
        image.css({'margin-left': 0});
        image.css({'padding-top': 0});
    }
}

function ZoomImage( image, slider )
{
	var ScaleFactor = slider.value;
	if ( isNaN( ScaleFactor ) )
	{
		ScaleFactor = 100;
	}
	image.data('scale', ScaleFactor );
	ApplyImageTransform( image );
}

function ApplyImageTransform( image )
{
	var Rotation = image.data('rotation');
	if ( isNaN( Rotation ) )
	{
		Rotation = 0;
	}

	var ScaleFactor = image.data( 'scale' )
	if ( isNaN( ScaleFactor ) )
	{
		ScaleFactor = 100;
	}
	image.css({'zoom': ScaleFactor+'%', 'transform': 'rotate(' + Rotation + 'deg)'});
}

function LoadFullQuickTextHistory( button, id, language )
{
    $J.ajax({
        type: "GET",
        url: "https://help.steampowered.com/ticketmaster/AjaxGetQuickTextRevisionHistory/",
        data: "id="+id+"&lang="+language
    })
	.fail( function()
	{
		ShowAlertDialog( "View Quick Text History", "There was an error loading history." );
	})
	.done( function( data )
	{
		$J(button).parent().html(data['html']);

	});
}

function CTextAutoComplete( elTarget, rgPlaceholders, strLanguage, strDeskproLanguage )
{
	if ( strDeskproLanguage == "Portuguese-Brazil" )
		strDeskproLanguage = "Brazilian"; // faqs in deskpro are like this.

	this.m_$Target = $J( elTarget );
	this.m_strLanguage = strLanguage;
	this.m_strDeskproLanguage = strDeskproLanguage;
	this.m_$Popup = null;
	this.m_strLastPopupWord = '';
	this.m_savedSelection = null;

	this.m_rgPlaceholders = rgPlaceholders;
	this.m_rgSortedKeys = Object.keys( this.m_rgPlaceholders );
	this.m_rgSortedKeys.sort( (a, b) => b.length - a.length);
	this.m_rePlaceholders = new RegExp( this.m_rgSortedKeys.map( RegExp.escape ).join( '|' ), 'g' );

		if ( this.m_$Target.parent().css( 'position' ) != 'relative' )
		this.m_$Target.wrap( '<div style="position: relative"></div>' );

	var _this = this;
	this.m_$Target.on( 'keydown.autocomplete', function( event ) { _this.OnInputKeyDown( event ); } );
	this.m_$Target.on( 'keyup.autocomplete', function( event ) { _this.OnInputKeyUp( event ); } );
	this.m_$Target.on( 'blur.autocomplete', function( event ) { _this.OnInputBlur( event ); } );
	this.m_$Target.on( 'paste.autocomplete', function( event ) { _this.OnPaste( event ); } );

	// Try to capture selection events - but the user may lift the mouse outside of our area, so we need to listen on the document.
	$J(document).on( 'mouseup.autocomplete', function( event ) { _this.OnMouseUp() } );

		this.m_$Target.on( 'click.links', 'a', function( event )
	{
		event.preventDefault();
		if ( event.ctrlKey )
			window.open( $J( event.target ).prop( 'href' ), '_blank' );
	});
}

CTextAutoComplete.KEY_ENTER = 13;
CTextAutoComplete.KEY_UP = 38;
CTextAutoComplete.KEY_DOWN = 40;
CTextAutoComplete.KEY_TAB = 9;
CTextAutoComplete.KEY_CTRL = 17;

CTextAutoComplete.prototype.ReplacePlaceholders = function( strText )
{
	var _this = this;
	return strText.replace( this.m_rePlaceholders, function( strMatched ){ return _this.m_rgPlaceholders[ strMatched ]; } );
};

CTextAutoComplete.prototype.InsertTextAndFocus = function( strText )
{
	this.InsertHTMLAndFocus( this.ReplacePlaceholders( strText ) );
};

// for text whose placeholders were already replaced; replacing again would expand hashtags inside the inserted text, like #screenshot in a link's #screenshots
CTextAutoComplete.prototype.InsertHTMLAndFocus = function( strText )
{
	this.RestoreSelection();

	if ( window.getSelection )
	{
		if ( window.getSelection().toString().replace(/\s/g, "") == this.m_$Target.text().replace(/\s/g, "") )
			this.m_$Target.closest( 'form' ).find( 'input[name="quicktext_id"]' ).val( 0 );

		document.execCommand("insertHTML", false, strText);
		this.SaveSelection();
	}
};

CTextAutoComplete.prototype.SaveSelection = function()
{
	if ( window.getSelection )
		this.m_savedSelection = window.getSelection().getRangeAt( 0 );
};

CTextAutoComplete.prototype.RestoreSelection = function()
{
	this.m_$Target.focus();
	if ( this.m_savedSelection != null && window.getSelection )
	{
		var selection = window.getSelection();
		selection.removeAllRanges();
		selection.addRange( this.m_savedSelection );
	}
};

CTextAutoComplete.prototype.GetFAQDictionary = function( hits, rgFAQNames, rgFAQLinks )
{
	for ( var i = 0; i < hits.length; ++i )
	{
		var faq = hits[i];
		rgFAQNames.push( faq.agent_title );
		rgFAQLinks.push( '[url=https://help.steampowered.com/faqs/view/' + faq.ref +']' + faq.title + '[/url]' );
	}
};

CTextAutoComplete.prototype.FAQSearch = function( strWord )
{
	var _this = this;
	var now = $J.now();
	_this.m_nLastTryShowPopup = now;
	setTimeout( function()
	{
		if (_this.m_nLastTryShowPopup > now || strWord.length == 1 )
		{
			return;
		}
		$J.ajax({
			type: "GET",
			dataType: "json",
			url: "https://help.steampowered.com/ticketmaster/AjaxSearchFAQs",
			data: $J.param( {
				search: strWord.slice(1),
				language: _this.m_strLanguage
			} )
		})
		.done( function( data )
		{
			var rgFAQNames = [];
			var rgFAQContent = [];
			_this.GetFAQDictionary( data, rgFAQNames, rgFAQContent );
			if ( rgFAQNames.length > 0 )
			{
				_this.SetPopupContents( rgFAQNames, rgFAQContent );
				_this.m_$Target.after( _this.m_$Popup );
			}
		} );
	}, 200);
};

CTextAutoComplete.prototype.QuickTextSearch = function( strWord )
{
	var _this = this;
	var now = $J.now();
	_this.m_nLastTryShowPopup = now;
	setTimeout( function()
	{
		if (_this.m_nLastTryShowPopup > now || strWord.length == 1 )
		{
			return;
		}
			$J.ajax({
			type: "GET",
			url: "https://help.steampowered.com/ticketmaster/AjaxSearchQuicktexts/",
			data: "search="+strWord.slice(1)+'&lang='+_this.m_strLanguage
		})
		.done( function( data )
		{
			var rgQts = [];
			var rgQtsContent = [];
			_this.m_rgQuickTexts = {};
			for ( var i = 0; i < data.quicktext.length; ++i )
			{
				rgQts.push( data.quicktext[i].button_text );
				rgQtsContent.push( _this.ReplacePlaceholders( data.quicktext[i].content.content ) );
			}
			if (rgQts.length > 0)
			{
				_this.SetPopupContents( rgQts, rgQtsContent );
				_this.m_$Target.after( _this.m_$Popup );
			}
		} );
	}, 200);

};

CTextAutoComplete.prototype.TryShowPopup = function()
{
	var wordRange = GetWordRangeAtCaret();
	var strWord = wordRange ? wordRange.range.toString() : '';
	if ( !strWord )
	{
		this.ClosePopup();
		return;
	}

		if ( strWord == this.m_strLastPopupWord )
		return;

		this.ClosePopup();
	this.m_strLastPopupWord = strWord;

		var rgMatches = [];
	var rgMatchesContent = [];
	for ( var i = 0; i < this.m_rgSortedKeys.length; i++ )
	{
		var strKey = this.m_rgSortedKeys[i];
		strKey = strKey.substr(0, strWord.length);
		if (strKey.toLowerCase() == strWord.toLowerCase())
		{
			rgMatches.push(this.m_rgSortedKeys[i]);
			rgMatchesContent.push( this.m_rgPlaceholders[this.m_rgSortedKeys[i]] );
		}
	}

	if ( rgMatches.length == 0 && !strWord.startsWith("~") && !strWord.startsWith("^") )
		return;

			var elWordWrap = document.createElement( 'span' );
	wordRange.range.insertNode( elWordWrap );
	var $WordWrap = $J( elWordWrap );

		var strName = this.m_$Target.data( 'autocomplete-style' );
	if ( !strName )
		strName = 'unknown_autocomplete';

		this.m_$Popup = $J ( '<div class="' + strName + '"></div>' );
	var nLeft = $WordWrap.offset().left - this.m_$Target.parent().offset().left;
	var nTop = $WordWrap.offset().top - this.m_$Target.parent().offset().top;
	nTop += $WordWrap.height();
	this.m_$Popup.css( 'left', nLeft + 'px' );
	this.m_$Popup.css( 'top', nTop + 'px' );
	$WordWrap.remove();

		if ( strWord.startsWith( "~" ) )
	{
		this.QuickTextSearch( strWord );
	}
		else if ( strWord.startsWith( "^" ) )
	{
		this.FAQSearch( strWord );
	}
	else
	{
				this.SetPopupContents( rgMatches, rgMatchesContent );
		this.m_$Target.after( this.m_$Popup );
	}
}

CTextAutoComplete.prototype.SetPopupContents = function( rgMatches, rgMatchesContent )
{
	if ( this.m_$Popup == null )
		return;

	this.m_$Popup.html( '' );
	for ( var i = 0; i < rgMatches.length; i++ )
	{
		var $Suggestion = $J( '<div data-content="' + escape( rgMatchesContent[i] ) + '" data-placeholder="' + rgMatches[i] + '">' + rgMatches[i] + '</div>' );
		if ( i == 0 )
			$Suggestion.addClass( 'focus' );

		this.m_$Popup.append( $Suggestion );
	}

	var _this = this;
	this.m_$Popup.children().on( 'click.autocomplete', function( event )
	{
		_this.RestoreSelection();
		_this.SelectSuggestion( $J( this ) );
	});
}

CTextAutoComplete.prototype.ClosePopup = function()
{
	if ( this.m_$Popup )
	{
		this.m_$Popup.remove();
		this.m_$Popup = null;
	}

	this.m_strLastPopupWord = '';
}

CTextAutoComplete.prototype.SelectSuggestion = function( $Suggestion, bAddTrailingSpace )
{
	if ( $Suggestion.length == 0 )
		return;

	var strPlaceholder = $Suggestion.data( 'placeholder' );

	if ( !strPlaceholder )
		return;

	var strValue = unescape( $Suggestion.data( 'content' ) );
	if ( bAddTrailingSpace )
		strValue += String.fromCharCode( 160 );

	ReplaceWordAtCaret( strValue );
	this.SaveSelection();

	this.ClosePopup();
	this.m_$Target.focus();
}

CTextAutoComplete.prototype.MakeLinksClickable = function( bEnabled )
{
	this.m_$Target.find( 'a' ).prop( 'contenteditable', !bEnabled );
}

CTextAutoComplete.prototype.OnPaste = function( event )
{
		event.preventDefault();
	event = event.originalEvent;

	var strText = '';
	if ( event.clipboardData && event.clipboardData.getData )
	{
		strText = event.clipboardData.getData( 'text/plain' );
	}
	else if ( window.clipboardData && window.clipboardData.getData )
	{
		strText = window.clipboardData.getData( 'Text' );
	}

	var $TmpDiv = $J( '<div>' );
	$TmpDiv.html( strText );
	strText = $TmpDiv[0].innerText;
	strText = strText.replace( /\n/g, '<br>' );

	this.InsertTextAndFocus( strText );
}

CTextAutoComplete.prototype.OnInputBlur = function( event )
{
		setTimeout( $J.proxy( this.ClosePopup, this ), 100 );
	this.MakeLinksClickable( false );
}

CTextAutoComplete.prototype.OnMouseUp = function( event )
{
	var elTarget = this.m_$Target.get( 0 );
	if ( !elTarget || elTarget != document.activeElement )
		return;

	this.SaveSelection();
}

CTextAutoComplete.prototype.OnInputKeyDown = function( event )
{
	if ( event.keyCode == CTextAutoComplete.KEY_CTRL )
		this.MakeLinksClickable( true );

	if ( !this.m_$Popup )
		return;

	var $CurSuggestion = this.m_$Popup.children( '.focus' );
	var $NewSuggestion = $J();

	if ( event.keyCode == CTextAutoComplete.KEY_TAB )
	{
		this.SelectSuggestion( $CurSuggestion, true );
		event.preventDefault();
		return;
	}

	if ( event.keyCode == CTextAutoComplete.KEY_ENTER )
	{
		this.SelectSuggestion( $CurSuggestion );
		event.preventDefault();
		return;
	}

	if ( event.keyCode == CTextAutoComplete.KEY_UP || event.keyCode == CTextAutoComplete.KEY_DOWN )
	{
		if ( event.keyCode == CTextAutoComplete.KEY_UP )
		{
			if ( $CurSuggestion.length )
				$NewSuggestion = $CurSuggestion.prev();
			if ( !$NewSuggestion.length )
				$NewSuggestion = this.m_$Popup.children( 'div:last-child' );
		}
		else
		{
			if ( $CurSuggestion.length )
				$NewSuggestion = $CurSuggestion.next();
			if ( !$NewSuggestion.length )
				$NewSuggestion = this.m_$Popup.children( 'div:first-child' );
		}

		if ( $NewSuggestion.length  )
		{
			$CurSuggestion.removeClass( 'focus' );
			$NewSuggestion.addClass( 'focus' );
			$NewSuggestion.get(0).scrollIntoViewIfNeeded();
		}

				event.preventDefault();
	}
}

CTextAutoComplete.prototype.OnInputKeyUp = function( event )
{
	if ( this.m_$Target.text().length == 0 )
		this.m_$Target.closest( 'form' ).find( 'input[name="quicktext_id"]' ).val( 0 );

	if ( event.keyCode == CTextAutoComplete.KEY_CTRL )
		this.MakeLinksClickable( false );

		this.TryShowPopup();
	this.SaveSelection();
}

function AddNoteFromAjax(data)
{
	var elDiv = $J(data['strHTML']);
	$J('#ticket_msgs').append( elDiv );
	elDiv.hide();
	elDiv.slideDown("fast");
	$J('#note_body').val( '' );
}

function PreviewBBCode( strDialogID )
{
	var strContent = $J( strDialogID ).val() ? $J( strDialogID ).val() : ConvertEditableContentToBBCode( $J( strDialogID )[0] );
	$J.ajax({
		type: "GET",
		url: "https://help.steampowered.com/ticketmaster/AjaxFormatBBCode/",
		data: $J.param({str: strContent})
	})
	.fail( function( xhr )
	{
		ShowAlertDialog( 'Ticketmaster', 'An error occurred while submitting your response. Please try again.' );
	})
	.done( function( data )
	{
		var rgReplacements = {
			'#username': 'usersaccountname',
			'#navlink': 'www.steampowered.com',
			'#gamename': 'Half-Life 2',
			'#gamestorelink': 'store.steampowered.com',
			'#gamesupport' : 'Tech Help Page Link',
			'#ticketnumber' : 'HT-QK5R-B8K6-58K8'
			};
		var elPreview = $J('.bbcode_preview');
		var $AutoComplete = new CTextAutoComplete( elPreview.next('#bbcode_formatted_message'), rgReplacements );
		$J('#bbcode_formatted_message').html( $AutoComplete.ReplacePlaceholders( data['str'] ) );
		elPreview.slideDown();
	});
}

function ToggleSearchResultSelection()
{
	var state = $J( '#select_all_checkbox' ).prop( 'checked' );
	$J( 'input[name="help_requests[]"]' ).each( function() {
		$J( this ).prop( 'checked', state );
	});
}

function DeleteAttachment( strRefCode, strAttachmentID )
{
	var $ConfirmDialog = ShowConfirmDialog( 'Ticketmaster', 'Are you sure you want to delete this attachment?', 'Delete', 'Cancel' )
	.done( function()
	{
		var $WaitDialog = ShowBlockingWaitDialog( 'header', 'waiting' );
		$J.ajax({
			type: "POST",
			url: "https://help.steampowered.com/ticketmaster/AjaxDeleteAttachment",
			data: { reference_code: strRefCode, attachment_id: strAttachmentID }
		})
		.fail( function( xhr )
		{
			ShowAlertDialog( 'Ticketmaster', 'An error occurred trying to handle that request. Please give us a few minutes and try again.' );
		})
		.done( function( data )
		{
			location.reload();
		})
		.always( function()
		{
			$WaitDialog.Dismiss();
		});
	});
}

function DeleteProcessAttachment( elem, strAttachmentID )
{
	ShowConfirmDialog( 'Ticketmaster', 'Are you sure you want to delete this attachment?', 'Delete', 'Cancel' )
	.done( function()
	{
		$J.ajax({
			type: "POST",
			url: "https://help.steampowered.com/ticketmaster/AjaxDeleteProcessAttachment",
			data: { attachment_id: strAttachmentID }
		})
		.fail( function()
		{
			ShowAlertDialog( 'Ticketmaster', 'An error occurred trying to handle that request. Please give us a few minutes and try again.' );
		})
		.done( function()
		{
			// removed in place rather than reloading, so an unsaved report on the ticket page isn't lost
			$J( elem ).closest( '.fileCard' ).remove();
		});
	});
}

var CreateTicket = {
	m_nLastKeyPressTimeMS: null,
	m_nAppID:0,
	m_nSteamID:0,
	m_nHelpIssue:0,
	m_nEmailAddress:null,
	m_sContactMethod:'steamid',
	m_nLastFormRequestTimeMS:0,
	Initialize: function( steamID )
	{
		this.m_sContactMethod = 'steamid';
		this.m_nSteamID = steamID;
	},
	ScheduleRequestTicketForm: function()
	{
		$J( '#contact_form' ).fadeOut();
		var time_now_ms = $J.now();
		this.m_nLastFormRequestTimeMS = time_now_ms;
		setTimeout( function() { CreateTicket.RequestTicketForm( time_now_ms ); }, 400 );

	},
	RequestTicketForm: function( time )
	{
		if ( time == this.m_nLastFormRequestTimeMS )
		{
			if ( this.m_nHelpIssue &&
				( ( this.m_sContactMethod == 'email' && this.m_sEmailAddress ) || ( this.m_sContactMethod == 'steamid' && this.m_nSteamID ))
			   )
			{
				var params = { appid: this.m_nAppID, helpissue: this.m_nHelpIssue };
				if ( this.m_sContactMethod == 'email' )
				{
					params.email = this.m_sEmailAddress;
				}
				if ( this.m_sContactMethod == 'steamid' )
				{
					params.steamid = this.m_nSteamID;
				}
				$J.ajax({
                		type: "GET",
                		url: "https://help.steampowered.com/ticketmaster/AjaxGetTicketSubmissionForm/",
                		data: $J.param( params )
                	})
                	.done( function ( data )
                	{
                		$J( '#contact_form' ).html( data.html );
                		$J( '#contact_form' ).fadeIn();
                		HelpRequestPage.InitHelpRequestAttachmentUpload( $J('#contact_form'));
                	} );
			}
		}
	},
	ContactChanged: function( radio )
	{
		var $radio = $J(radio);
		this.m_sContactMethod = $radio.val();
		this.ScheduleRequestTicketForm();
	},
	EmailChanged: function( input )
	{
		this.m_sEmailAddress = $J( input ).val();
		this.m_sContactMethod = 'email';
		this.ScheduleRequestTicketForm();
	},
	SelectHelpIssue: function( select )
	{
		this.m_nHelpIssue = $J( select ).find('option:selected').val();
		this.ScheduleRequestTicketForm();
	},
	AppSearchKeyUp: function( e )
	{
		var time_now_ms = $J.now();
		this.m_nLastKeyPressTimeMS = time_now_ms;
		if ( e.which == 13 )
			CreateTicket.DoAppSearch( time_now_ms );	// ENTER key triggers immediately
		else
			setTimeout( function() { CreateTicket.DoAppSearch( time_now_ms ); }, 400 );
	},
	DoAppSearch: function( time_last_keyup )
	{
		var strSearch = $J( '#help_app_search_input' ).val();
		if ( time_last_keyup == this.m_nLastKeyPressTimeMS && strSearch )
		{
			$J.ajax({
				type: "GET",
				url: "https://help.steampowered.com/ticketmaster/AjaxSearchForAppByName",
				data: { partial: strSearch }
			})
				.fail( function( xhr )
				{
					$J( '#help_search_applist').html( '<div>Failed to load app list</div>' );
				})
				.done( function( data )
				{
					// build results
					var $Results = $J();
					if ( data.matches && data.matches.length )
					{
						for ( var i = 0; i < data.matches.length; i++ )
						{
							$Results = $Results.add( '<div onclick="CreateTicket.SelectApp( this ); return false;" href="javascript:void(0);" class="create_ticket_app_name" data-suggestion="' + data.matches[i].app_name + '" data-appid="' + data.matches[i].appid + '">' + data.matches[i].app_name + ' ('+data.matches[i].appid+')' + '</div>' );
						}
					}
					else
					{
						$Results = $Results.add( '<div>No products found</div>' );
					}
					$J( '#help_search_applist').html( $Results );
				});
		}
	},
	SelectApp: function( element )
	{
		var $element = $J( element );
		this.m_nAppID = $element.data('appid');
		$J( '.create_ticket_app_name' ).hide();
		$J( '#help_app_search_input' ).val( $element.text() );

		this.ScheduleRequestTicketForm();
	},

	UserSearchKeyUp: function( e )
	{
		$J( '#contact_form' ).fadeOut();
		this.m_sContactMethod = 'steamid';
		var time_now_ms = $J.now();
		this.m_nLastKeyPressTimeMS = time_now_ms;
		if ( e.which == 13 )
			CreateTicket.UserSearch( time_now_ms );	// ENTER key triggers immediately
		else
			setTimeout( function() { CreateTicket.UserSearch( time_now_ms ); }, 400 );
	},
	UserSearch: function( time_last_keyup )
	{
		var strSearch = $J( '#help_user_search_input' ).val();
		var _this = this;
		if ( time_last_keyup == this.m_nLastKeyPressTimeMS )
		{
			$J.ajax({
				type: "GET",
				url: "https://help.steampowered.com/ticketmaster/AjaxFindUser",
				data: { user: strSearch }
			})
				.fail( function( xhr )
				{
					ShowAlertDialog( 'Ticketmaster', 'No user exists for this Steam Account' );
				})
				.done( function( data )
				{
					$J( '#help_user > img').attr( 'src', data.img );
					$J( '#help_user > a').attr( 'href', data.url );
					$J( '#help_user > a').text(data.account);
					$J( '#help_user' ).show();
					_this.m_nSteamID = data.steamid;
					_this.ScheduleRequestTicketForm();
				});
		}
	}
}


function InitAutocollapse()
{
	$J('.ticketmaster_autocollapse').each( function() {
		var content = this;
		var $Content = $J(content);
		$Content.wrap( $J('<div/>', {'class': 'game_page_autocollapse_ctn ticketmaster_autocollapse_ctn' } ) );

		var $Container = $Content.parent();

		var $ReadMore = $J('<div/>', {'class': 'game_page_autocollapse_readmore' }).text( '⇓ EXPAND ⇓' );
		var $Fade = $J('<div/>', {'class': 'game_page_autocollapse_fade' } ).append( $ReadMore );
		$Container.append( $Fade );

		var nInterval = 0;
		var nMaxHeight = parseInt( $Content.css('max-height') );
		if ( !nMaxHeight )
			return;

		var bMaxHeightSet = true;

		$Content.on( 'gamepage_autocollapse_expand', function() {
			if ( $Container.hasClass( 'collapsed' ) )
			{
				$Container.removeClass( 'collapsed' );
				$Container.addClass( 'expanded' );

				if ( bMaxHeightSet )
				{
					$Content.animate( {'max-height': content.scrollHeight + 20 + 'px'}, 'fast', null, function() { $Content.css('max-height', 'none' ); } );
				}
				window.clearInterval( nInterval );
			}
		});

		$ReadMore.click( function() { $Content.trigger('gamepage_autocollapse_expand'); } );

		var fnCheckHeight = function ()	{
			if ( content.scrollHeight > nMaxHeight + 60 )
			{
				$Content.css( 'max-height', nMaxHeight + 'px' );
				$Container.addClass( 'collapsed' );
				window.clearInterval( nInterval );
				bMaxHeightSet = true;

				var $Collapse = $J('<div/>', {'class': 'game_page_autocollapse_collapse' } ). text( '⇑ COLLAPSE ⇑' );
				var $CollapseCtn = $J('<div/>', {'class': 'game_page_autocollapse_collapse_ctn' } ).append( $Collapse );
				$Content.append( $CollapseCtn );

				$Content.on( 'gamepage_autocollapse_collapse', function() {
					if ( $Container.hasClass( 'expanded' ) )
					{
						$Content.css( 'max-height', content.scrollHeight + 20 + 'px' );
						$Container.removeClass( 'expanded' );
						$Container.addClass( 'collapsed' );

						if ( bMaxHeightSet )
						{
							$Content.animate( {'max-height': nMaxHeight + 'px'}, 'fast', null, function() { $Content.css('max-height', nMaxHeight+'px' ); } );
						}
						window.clearInterval( nInterval );
					}
				});

				$Collapse.click( function() { $Content.trigger('gamepage_autocollapse_collapse'); } );

			}
			else if ( bMaxHeightSet )
			{
				$Content.css( 'max-height', 'none' );
				bMaxHeightSet = false;
			}
		};

		nInterval = window.setInterval( fnCheckHeight, 250 );
		fnCheckHeight();

	});
}

function ToggleTicketActions()
{
	var $ViewActions = $J( '.ticket_view_actions' );
	if ( $ViewActions.data( 'state' ) == 'shown' )
	{
		$J( '.ticket_msg_action' ).slideUp( 'fast' );
		$ViewActions.data( 'state', 'hidden' );
		$ViewActions.find( 'a' ).text( 'View Ticket Actions ' );
	}
	else
	{
		$J( '.ticket_msg_action' ).slideDown( 'fast' );
		$ViewActions.data( 'state', 'shown' );
		$ViewActions.find( 'a' ).text( 'Hide Ticket Actions ' );
	}
}

function InitTicketNavigators( strCurrentTicket, strTicketAction )
{
	var strNextTicket = NextPrev.GetNextRequest( strCurrentTicket );
	var strPrevTicket = NextPrev.GetPrevRequest( strCurrentTicket );
	NextPrev.sCurrentTicket = strCurrentTicket;

	if ( !strNextTicket && !strPrevTicket )
	{
		$J( '.ticket_navigator' ).hide();
		return;
	}

	$J( '.ticket_navigator' ).show();

	// set next buttons
	var $NextButtons = $J( '.ticket_navigator .next_ticket' );
	if ( strNextTicket )
	{
		$NextButtons.attr( 'href', 'https://help.steampowered.com/ticketmaster/' + strTicketAction + '/' + strNextTicket );
	}
	else
	{
		$NextButtons.addClass( 'disabled' );
	}

	// set prev buttons
	var $PrevButtons = $J( '.ticket_navigator .prev_ticket' );
	if ( strPrevTicket )
	{
		$PrevButtons.attr( 'href', 'https://help.steampowered.com/ticketmaster/' + strTicketAction + '/' + strPrevTicket );
	}
	else
	{
		$PrevButtons.addClass( 'disabled' );
	}
}

function SetNextTicket( strCurrentTicket )
{
	var strNextTicket = NextPrev.GetNextRequest( strCurrentTicket );
	if ( strNextTicket )
	{
		$J( '.RespondToTicketForm' ).data( 'next', 'https://help.steampowered.com/ticketmaster/ticket/' + strNextTicket );
				$J( '#elevate_dialog' ).find( 'form' ).attr( 'data-next', 'https://help.steampowered.com/ticketmaster/ticket/' + strNextTicket );
	}
}

function FillTicketQueueLinks( strCurrentTicket )
{
	var elQueue = $J( '#ticket_queue' );
	var vecRequests = NextPrev.GetHelpRequests();
	for ( var i = 0; i < vecRequests.length; i++ )
	{
		var bPreloaded = NextPrev.HasPagePreloaded( vecRequests[i] );
		var strText = bPreloaded ? NextPrev.GetTicketAccount( vecRequests[i] ) : vecRequests[i];
		PreloadTicket( vecRequests[i] );
		if ( vecRequests[i] != strCurrentTicket )
		{
			var strStyleDisabled = !bPreloaded ? 'disabled' : '';
			var $elTicket = elQueue.append( '<a class="' + strStyleDisabled + ' ticket_queue_link" data-ticket="' + vecRequests[i] + '" href="javascript:LoadPreloadedTicket( \'' + vecRequests[i] + '\')">' + strText + '</a>' );
		}
		else
		{
			var $elTicket = elQueue.append( '<span data-ticket="' + strCurrentTicket + '" class="ticket_queue_link current_queue_pos">' + strText + '</span>' );
		}
	}

	if ( vecRequests.length > 0 )
	{
		$J( '#ticket_queue_cont' ).show();
		NextPrev.EnableKeyboardNav( true );
	}
}

function PreloadTicket( strTicketRef )
{
	if ( !NextPrev.HasPagePreloaded( strTicketRef ) && !NextPrev.IsPagePreloading( strTicketRef ) )
	{
		// set empty so we dont try to load it multiple times if multiple requests
		NextPrev.SetPagePreload( strTicketRef, { html:'loading', account_name:'undefined' } );
		$J.ajax({
			type: "GET",
			url: "https://help.steampowered.com/ticketmaster/AjaxPreloadTicket/" + strTicketRef,
		})
			.fail( function( xhr )
			{
				console.log( xhr );
				ShowAlertDialog( 'Ticketmaster', 'There was an error pre-loading ticket reference:' + strTicketRef ).done( function() { location.reload(); } );
			})
			.done( function( data )
			{
				NextPrev.SetPagePreload( strTicketRef, data );
				console.log( 'Preloaded: ' + strTicketRef );
				if ( data.request_type != 100 )
				{
					$J("#ticket_queue").find("[data-ticket='" + strTicketRef + "']").remove();
					NextPrev.RemoveRequest( strTicketRef );
				}
				else
				{
					$J("#ticket_queue").find("[data-ticket='" + strTicketRef + "']").removeClass( 'disabled' );
					$J("#ticket_queue").find("[data-ticket='" + strTicketRef + "']").text( data.account_name );
				}
			});
	}
}

function LoadNextPreloadedTicket( strTicketRef )
{
	LoadPreloadedTicket( NextPrev.GetNextRequest( strTicketRef ) );
}

function LoadPreviousPreloadedTicket( strTicketRef )
{
	LoadPreloadedTicket( NextPrev.GetPrevRequest( strTicketRef ) );
}

function LoadPreloadedTicket( strTicketRef )
{
	if ( strTicketRef && NextPrev.HasPagePreloaded( strTicketRef ) )
	{
		$J("#ticket_details_container").html( NextPrev.GetPagePreload( strTicketRef ) );
		history.replaceState( {}, '', 'https://help.steampowered.com/ticketmaster/ticket/' + strTicketRef );
		$J(".purchase_tooltip").remove();
	}
}

// next/previous related functions
var NextPrev = {
	s_strKey: 'nextprev_requests',
	sCurrentTicket: null,
	mapTickets: new Map(),

	bEnableKeyNav: false,

	GetHelpRequests: function()
	{
		if ( !sessionStorage.getItem( NextPrev.s_strKey ) )
			return [];

		return JSON.parse( sessionStorage.getItem( NextPrev.s_strKey ) );
	},

	SetHelpRequests: function( vecHelpRequests )
	{
		sessionStorage.setItem( NextPrev.s_strKey, JSON.stringify( vecHelpRequests ) );
		PreapprovalQueue.ClearCachedApprovals(); // we piggy back since this there is an implicit backwards connection from the preapproval queue to us
	},

	ClearHelpRequests: function()
	{
		sessionStorage.removeItem( NextPrev.s_strKey );
		PreapprovalQueue.ClearCachedApprovals(); // we piggy back since this there is an implicit backwards connection from the preapproval queue to us
	},

	RemoveRequest: function( strTicketRef )
	{
		var vecHelpRequests = NextPrev.GetHelpRequests();
		var i = vecHelpRequests.indexOf( strTicketRef );
		if ( i > -1 )
			vecHelpRequests.splice( i, 1 );

		NextPrev.SetHelpRequests( vecHelpRequests );
	},

	EnableKeyboardNav: function( bEnable )
	{
		NextPrev.bEnableKeyNav = bEnable;
		$J( window ).off( "keyup", NextPrev.HandleKeyboardNav );
		if ( bEnable )
			$J( window ).on( "keyup", NextPrev.HandleKeyboardNav );
	},

	HandleKeyboardNav: function( event )
	{
		if ($J(event.target).closest("input")[0]) {
			return;
		}

		if ($J(event.target).closest("textarea")[0]) {
			return;
		}

		var key = event.key;
		if ( key == 'n' )
		{
			LoadNextPreloadedTicket( NextPrev.sCurrentTicket );
		}
		else if ( key == 'b' )
		{
			LoadPreviousPreloadedTicket( NextPrev.sCurrentTicket );
		}
	},

	HasPagePreloaded: function( strTicketRef )
	{
		return NextPrev.mapTickets.has( strTicketRef ) && NextPrev.mapTickets.get( strTicketRef ).html != 'loading';
	},

	IsPagePreloading: function( strTicketRef )
	{
		return 	NextPrev.mapTickets.has( strTicketRef ) && NextPrev.mapTickets.get( strTicketRef ).html == 'loading';
	},

	SetPagePreload: function( strTicketRef, pageData )
	{
		if ( !NextPrev.mapTickets.has( strTicketRef ) || NextPrev.mapTickets.get( strTicketRef ).html == 'loading' )
		{
			NextPrev.mapTickets.set( strTicketRef, pageData );
		}
	},

	GetPagePreload: function( strTicketRef )
	{
		return NextPrev.mapTickets.get( strTicketRef ).html;
	},

	GetTicketAccount: function( strTicketRef )
	{
		return NextPrev.mapTickets.get( strTicketRef ).account_name;
	},

	GetNextRequest : function( strTicket )
	{
		var vecRequests = NextPrev.GetHelpRequests();
		for ( var i = 0; i < vecRequests.length; i++ )
		{
			if ( vecRequests[i] != strTicket )
				continue;

			if ( i == vecRequests.length )
				return null;

			return vecRequests[i + 1];
		}

		return null;
	},

	GetPrevRequest: function( strTicket )
	{
		var vecRequests = NextPrev.GetHelpRequests();
		for ( var i = 0; i < vecRequests.length; i++ )
		{
			if ( vecRequests[i] != strTicket )
				continue;

			if ( i == 0 )
				return null;

			return vecRequests[i - 1];
		}

		return null;
	}
};

function InitPreapprovalQueue( txnID, steamID, strTicketRef, strAccountName )
{
	PreapprovalQueue.rgCurrentTicket.length = 0;
	PreapprovalQueue.rgCurrentTicket.push( txnID );
	PreapprovalQueue.rgCurrentTicket.push( steamID );
	PreapprovalQueue.rgCurrentTicket.push( strTicketRef );
	PreapprovalQueue.rgCurrentTicket.push( strAccountName );

	PreapprovalQueue.InitFromCachedApprovals();

	PreapprovalQueue.EnableKeyboardNav( true );
	PreapprovalQueue.RenderQueue();
}

var PreapprovalQueue = {
	strSessionKey: 'preapproval_cache3',
	mapPreapprovals: new Map(), // map of map of arrays txn => [steamid, ticketref, accountname]
	rgCurrentTicket: [], // [txnid, steamid, ticketref, accountname]
	rgApprovalTypes: [ 'approvals', 'denials', 'hijacks', 'sold' ],

	bEnableKeyNav: false,

	InitFromCachedApprovals: function()
	{
		PreapprovalQueue.rgApprovalTypes.forEach( function( strType ) {
			var strKey = PreapprovalQueue.strSessionKey + '_' + strType;
			if ( sessionStorage.getItem( strKey ) )
			{
				PreapprovalQueue.mapPreapprovals.set( strType, new Map( JSON.parse( sessionStorage.getItem( strKey ) ) ) );
			}
			else if ( !PreapprovalQueue.mapPreapprovals.has( strType ) )
			{
				PreapprovalQueue.mapPreapprovals.set( strType, new Map() );
			}
		} );

		PreapprovalQueue.RenderQueue();
	},

	CacheApprovals: function()
	{
		PreapprovalQueue.mapPreapprovals.forEach(
			function( internalMap, key ) {
				sessionStorage.setItem( PreapprovalQueue.strSessionKey + '_' + key, JSON.stringify( Array.from( internalMap.entries() ) ) );
			} );
	},

	ClearCachedApprovals: function()
	{
		PreapprovalQueue.rgApprovalTypes.forEach( function( strType ) {
			var strKey = PreapprovalQueue.strSessionKey + '_' + strType;
			sessionStorage.removeItem( strKey );
		} );
	},

	HandleTxn: function( strApprovalType, txnID, steamID, strTicketRef, strAccountName )
	{
		PreapprovalQueue.RemoveTxn( txnID );
		PreapprovalQueue.mapPreapprovals.get( strApprovalType ).set( txnID, [ steamID, strTicketRef, strAccountName ] );

		PreapprovalQueue.RenderQueue();
		LoadNextPreloadedTicket( PreapprovalQueue.rgCurrentTicket[2] )
	},

	CopyMap: function( strApprovalType )
	{
		PreapprovalQueue.CopyMapInternal( PreapprovalQueue.mapPreapprovals.get( strApprovalType ), 0 );
	},

	CopyReferences: function( strApprovalType )
	{
		PreapprovalQueue.CopyMapInternal( PreapprovalQueue.mapPreapprovals.get( strApprovalType ), 1 );
	},

	CopyMapInternal: function( map, idx )
	{
		var sList = "";
		var nCount = map.size;
		map.forEach(
			function( value )
			{
				sList += value[idx];
				if ( --nCount > 0 )
					sList += "\n";
			} );

		navigator.clipboard.writeText( sList );
	},

	RemoveTxn: function( txnID )
	{
		PreapprovalQueue.mapPreapprovals.forEach(
			function( internalMap, key ) {
				internalMap.delete( txnID );
			} );

		PreapprovalQueue.RenderQueue();
	},

	EnableKeyboardNav: function( bEnable )
	{
		PreapprovalQueue.bEnableKeyNav = bEnable;
		$J( window ).off( "keyup", PreapprovalQueue.HandleKeyboardNav );
		if ( bEnable )
			$J( window ).on( "keyup", PreapprovalQueue.HandleKeyboardNav );
	},

	HandleKeyboardNav: function( event )
	{
		if ($J(event.target).closest("input")[0]) {
			return;
		}

		if ($J(event.target).closest("textarea")[0]) {
			return;
		}

		var key = event.key;
		if ( key == 'a' )
		{
			PreapprovalQueue.HandleTxn( 'approvals', PreapprovalQueue.rgCurrentTicket[0], PreapprovalQueue.rgCurrentTicket[1], PreapprovalQueue.rgCurrentTicket[2], PreapprovalQueue.rgCurrentTicket[3] );
		}
		else if ( key == 'f' )
		{
			PreapprovalQueue.HandleTxn( 'denials', PreapprovalQueue.rgCurrentTicket[0], PreapprovalQueue.rgCurrentTicket[1], PreapprovalQueue.rgCurrentTicket[2], PreapprovalQueue.rgCurrentTicket[3] );
		}
		else if ( key == 'h' )
		{
			PreapprovalQueue.HandleTxn( 'hijacks', PreapprovalQueue.rgCurrentTicket[0], PreapprovalQueue.rgCurrentTicket[1], PreapprovalQueue.rgCurrentTicket[2], PreapprovalQueue.rgCurrentTicket[3] );
		}
		else if ( key == 's' )
		{
			PreapprovalQueue.HandleTxn( 'sold', PreapprovalQueue.rgCurrentTicket[0], PreapprovalQueue.rgCurrentTicket[1], PreapprovalQueue.rgCurrentTicket[2], PreapprovalQueue.rgCurrentTicket[3] );
		}
		else if ( key == 'u' )
		{
			PreapprovalQueue.RemoveTxn( PreapprovalQueue.rgCurrentTicket[0] );
		}
	},

	ResolveApprovals: function()
	{
		const preapprovals = {};
		for (const [key, innerMap] of PreapprovalQueue.mapPreapprovals) {
			preapprovals[key] = Object.fromEntries(innerMap);
		}

		// Stringify the object
		const strPreapprovals = JSON.stringify(preapprovals);

		var $WaitDialog = ShowBlockingWaitDialog( 'Pre-approval', 'Submitting pre-approvals' );

		$J.ajax({
			type: "POST",
			url: "https://help.steampowered.com/ticketmaster/AjaxPreapproveTxns/",
			data: {
				preapprovalTxns: strPreapprovals,
			}
		})
			.fail( function( xhr )
			{
				ShowAlertDialog( 'Pre-approval', 'Failed to process pre-approvals.  Your transactions will be refreshed to ensure you have the latest state.' ).done( function() { location.reload() } );
			})
			.done( function( data )
			{
				ShowAlertDialog( 'Pre-approval', 'Finished submitting all pre-approvals.  Any submitted tickets have been resolved.' );
				PreapprovalQueue.ClearCachedApprovals();
			}).always( function()
			{
				$WaitDialog.Dismiss();
			});
	},

	RenderQueue: function()
	{
		var elTicketQueueEntry = $J("#ticket_queue").find(".ticket_queue_link");
		elTicketQueueEntry.removeClass( 'ticket_queue_deny' );
		elTicketQueueEntry.removeClass( 'ticket_queue_approve' );

		PreapprovalQueue.mapPreapprovals.forEach(
			function( internalMap, strKeyType ) {
				var elQueue = $J( '.' + strKeyType + '_queue' );
				elQueue.empty();

				internalMap.forEach(
					function( value, key ) {
						elQueue.append( '<div data-ticket="' + value[1] + '" class=""><a href="javascript:LoadPreloadedTicket( \'' + value[1] + '\')">' + value[2] + '</a></div>' );
						var elTicketQueueEntry = $J("#ticket_queue").find("[data-ticket='" + value[1] + "']");
						if ( strKeyType == 'approvals' )
						{
							elTicketQueueEntry.removeClass( 'ticket_queue_deny' );
							elTicketQueueEntry.addClass( 'ticket_queue_approve' );
						}
						else
						{
							elTicketQueueEntry.addClass( 'ticket_queue_deny' );
							elTicketQueueEntry.removeClass( 'ticket_queue_approve' );
						}
					}
				);
			} );

		PreapprovalQueue.CacheApprovals();
	}
};

function WatchHelpRequest( strHelpRequestReference, bEnable )
{
	$J.ajax({
		type: "POST",
		url: "https://help.steampowered.com/ticketmaster/AjaxWatchHelpRequest/",
		data: {
			reference_code: strHelpRequestReference,
			enable: bEnable
		}
		})
	.fail( function( xhr )
	{
		console.log( xhr );
		ShowAlertDialog( 'Ticketmaster', 'An error occurred attempting to watch this ticket. Please try again.' ).done( function() { location.reload(); } );
	})
	.done( function( data )
	{
		location.reload();
	});

}

function MarkHelpRequestAsViewed( strHelpRequestReference )
{
	$J.ajax({
		type: "POST",
		url: "https://help.steampowered.com/ticketmaster/AjaxMarkHelpRequestAsViewed/",
		data: {
			reference_code: strHelpRequestReference
		}
	})
	.fail( function ( xhr )
	{
		console.log( 'AjaxMarkHelpRequestAsViewed failed with ' + xhr );
	} );
}

function ToggleEventLogDetails( strEventID )
{
	var el = $J( '#'+strEventID );
	if ( el.hasClass( 'collapsed' ) )
	{
		$J( '.event_log_detail_body' ).each( function() { $J( this ).addClass( 'collapsed' ); } );
	}
	$J( '#'+strEventID ).toggleClass( 'collapsed' );
}

function MarkAnnouncementRead( ulAnnouncementID )
{
	var strExisting = V_GetCookie( 'steamAgentAnnoucementsRead' );
	var vecExisting = (strExisting) ? strExisting.split(',') : [];

	if ( vecExisting.indexOf( ulAnnouncementID ) < 0 )
		vecExisting.push( ulAnnouncementID );

	vecExisting = vecExisting.slice( -20 );
	console.log( vecExisting );
	V_SetCookie( 'steamAgentAnnoucementsRead', vecExisting.join( ',' ), 30, '/' );
}

function MarkTickerAnnouncementRead( elButton, ulAnnouncementID )
{
	MarkAnnouncementRead( ulAnnouncementID );
	$J( elButton ).closest( '.ticker_announcement' ).remove();
}

function OnAnnouncementPlacementChange( elSelect )
{
	var $Select = $J( elSelect );
	var ePlacement = $Select.val();

	var $Form = $Select.closest( 'form' );
	if ( ePlacement == 2 )
		$Form.find( '.ticket_details_only' ).show();
	else
		$Form.find( '.ticket_details_only' ).hide();
}

function OnClickAnnouncementPlacementSpan( elSpan )
{
	var $Prev = $J( elSpan ).prev();
	$Prev.attr( 'checked', 'checked' ).change();
}

function CheckAllChildCheckboxes( $Parent, bCheck )
{
	$Parent.find( 'input[type="checkbox"]' ).prop( 'checked', bCheck );
	OnRequestTypeFilterDialogChange();
}

function OnRequestTypeFilterDialogChange()
{
	// determine if all checkboxes are checked
	var $Form = $J( '#reqesttype_filter_form' );
	var vecCheckboxes = $Form.find( 'input[type="checkbox"]' );
	var vecChecked = vecCheckboxes.filter( function() { return $J( this ).prop( 'checked' ) } );
	$Form.find( '.all_checked' ).val( vecCheckboxes.length == vecChecked.length ? 1 : 0 );

	// if nothing is checked, hide submit button
	// would like this supported by the modal.. to add later
	if ( vecChecked.length == 0 )
	{
		$Form.closest( '.newmodal_content' ).find( '.btn_green_white_innerfade.btn_medium' ).hide();
	}
	else
	{
		$Form.closest( '.newmodal_content' ).find( '.btn_green_white_innerfade.btn_medium' ).show();
	}
}

function OnLanguageRuleChanged( elSelect, ulTickerCategoryID, eEscalationLevel, eLanguage )
{
	var $Select = $J( elSelect );
	$Select.prop( 'disabled', 'disabled' );

	var eRule = $Select.val();
	$J.ajax({
		type: "POST",
		url: "https://help.steampowered.com/ticketmaster/AjaxSetLanguageRule/",
		data: {
			ticker_category_id: ulTickerCategoryID,
			escalation_level: eEscalationLevel,
			language: eLanguage,
			rule: eRule
		}
	})
	.done( function( data )
	{

	})
	.fail( function ( xhr )
	{
		alert( 'Failed to set langauge rule' );
	})
	.always( function()
	{
		$Select.prop( 'disabled', false );
	});
}

function ShowChangeLanguageDialog( strReferenceCode, eCurrentLanguage, eHelpRequestType, eEscalationLevel )
{
	// create dialog with throbber
	var $DialogContents = $J( '<div class="ticket_language_dialog"></div>' );
	var $Throbber = $J( "<div class=\"throbber\">\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t<\/div>" );
	$DialogContents.html( $Throbber );
	$Throbber.addClass( 'loading' );

	var $Dialog = ShowConfirmDialog( 'Language', $DialogContents, 'Submit', 'Cancel' )
	.done( function()
	{
		var $Form = $DialogContents.find( 'form' );
		SubmitFormAndReload_WaitDialog( $Form, 'Language', 'Updating Ticket', 'Failed to update ticket. Please try again.' );
	});

	// hide the submit button until loaded
	$Dialog.GetContent().find( '.btn_green_white_innerfade.btn_medium' ).hide();

	// grab contents from backend. This dialog makes backend requests for each ticket type, so just grab the HTML when needed
	$J.ajax({
		type: "GET",
		url: "https://help.steampowered.com/ticketmaster/AjaxSetTicketLanguageDialog/",
		data:
		{
			reference_code: strReferenceCode,
			current_language: eCurrentLanguage,
			help_request_type: eHelpRequestType,
			escalation_level: eEscalationLevel
		}
	})
	.done( function( data )
	{
		$DialogContents.html( data.html );
		$Dialog.GetContent().find( '.btn_green_white_innerfade.btn_medium' ).show();
	})
	.fail( function ( xhr )
	{
		$DialogContents.text( 'Failed to load' );
	});
}

function UpdateAccountRecoveryQuickText( strFormID )
{
	var names = [];
	var $form = $J( strFormID );
	$form.find('input[type=checkbox]:checked').each( function( idx, element ){
		names.push( element.getAttribute('name') );
	});

	var purpose = null;
	if ( names.indexOf( 'reset_password') > -1 && names.indexOf( 'change_email') > -1 )
	{
		purpose = 'emailandpassword';
	}
	if ( names.indexOf( 'reset_password') > -1 && names.indexOf( 'change_email') == -1 )
	{
		purpose = 'passwordonly';
	}
	if ( names.indexOf( 'reset_password') == -1 && names.indexOf( 'change_email') == -1 && names.indexOf( 'remove_account_security' ) > -1 )
	{
		purpose = 'security';
	}

	$J( '.recovery_quicktext').hide();
	$J( '#recovery_quicktext_'+purpose ).show();
	$form.attr( 'data-quicktext', $J( '#recovery_quicktext_'+purpose ).data( 'content' ) );
	$form.attr( 'data-quicktextid', $J( '#recovery_quicktext_'+purpose ).data( 'quicktextid' ) );
}

function SubmitFormAndPopulateQuickTextEntryBox( strDialogID, strHeader, strWaiting, strError, strSteamID, bOpenSuportTool )
{
	var _strDialogID = strDialogID;
	SubmitFormAndCallFunction_CustomDialog( strDialogID, strHeader, strWaiting, strError, function (data)
	{
		var content = $J( _strDialogID ).attr( 'data-quicktext' );
		var id = $J( _strDialogID ).attr( 'data-quicktextid' );

		if ( content )
			InsertQuickText( '#ticket_reply_button', content, id, false );

		var bCanceledRefunds = $J( _strDialogID ).find( 'input[name="cancel_pending_refunds"]' ).prop("checked");
		if ( bCanceledRefunds )
		{
			var $TextArea = $J( '#reply_text' );

			var $AutoComplete = $TextArea.data( 'textautocomplete' );
			$AutoComplete.InsertTextAndFocus( '#cancelrefunds' );
		}


		// refresh the account page
		if ( bOpenSuportTool )
			window.open( 'https://steamsupport.valvesoftware.com/account_support.php?steamID='+strSteamID, 'TicketMaster-SupportToolWindow' );
	});
}

function AddQuicktextForExport( elQuicktext )
{
	var $Quicktext = $J( elQuicktext );
	var $ExportForm = $J( '#export_qt_form' );

	var unQuickTextID = $Quicktext.data( 'quicktextid' );
	var strQuickTextTitle = $Quicktext.data( 'title' );

	if ( $J( '#exportqt_' + unQuickTextID ).length )
	{
		return; // already appended
	}

	$ExportForm.prepend( '<div><input id="exportqt_' + unQuickTextID + '" type="hidden" name="quicktexts[]" value="' + unQuickTextID + '">' +
						'<a target="_blank" href="https://help.steampowered.com/ticketmaster/editquicktext?id='+ unQuickTextID +'">'+strQuickTextTitle+'</a> ' +
						'<a onclick="$J( this ).parent().remove()" class="remove_export_quicktext">X</a></div>' );
	$Quicktext.parent().remove();
}

function DeleteQuickTextExport( unExportID )
{
	$J.ajax({
		type: "GET",
		url: "https://help.steampowered.com/ticketmaster/AjaxDeleteQuickTextExport/",
		data:
		{
			exportid: unExportID
		}
	}).done( function( data )
	{
		location.reload();
	})
	.fail( function ( xhr )
	{
		ShowAlertDialog( 'Ticketmaster', 'An error occurred while submitting your response. Please try again.' );
	});
}

function AcceptOrRejectEdit( bAcceptEdit, unPendingEditID )
{
	if ( !bAcceptEdit )
	{
		var $DialogContents = $J( '#reject_pending_edit' ).clone();

		var $Dialog = ShowConfirmDialog( 'Provide Feedback for rejected edit', $DialogContents.show(), 'Submit', 'Cancel' )
			.done( function()
			{
				var $TextArea = $DialogContents.find( '#feedback' );

								var strFeedback = $TextArea.val();

				$J.ajax({
					type: "GET",
					url: "https://help.steampowered.com/ticketmaster/AjaxApproveRejectQuickTextEdit/",
					data: {
						approved: bAcceptEdit,
						editid: unPendingEditID,
						feedback: strFeedback
					}
				}).done(function (data) {
					location.reload();
				})
					.fail(function (xhr) {
						ShowAlertDialog('Ticketmaster', 'An error occurred while submitting your response. Please try again.');
				});
			});
	}
	else
	{
		$J.ajax({
			type: "GET",
			url: "https://help.steampowered.com/ticketmaster/AjaxApproveRejectQuickTextEdit/",
			data: {
				approved: bAcceptEdit,
				editid: unPendingEditID
			}
		}).done(function (data) {
			location.reload();
		})
			.fail(function (xhr) {
				ShowAlertDialog('Ticketmaster', 'An error occurred while submitting your response. Please try again.');
			});
	}
}

function RequestLanguageRuleChanges()
{
	$J( '.language_rule_changes_show' ).remove();
	$J( '.language_rules_changes_content' ).show();

	$J.ajax(
	{
		type: "GET",
		url: "https://help.steampowered.com/ticketmaster/AjaxGetLanguageRuleChanges/"
	})
	.done(function (data)
	{
		$J( '.language_rules_change_response' ).html( data.html );
	})
	.fail(function (xhr)
	{
		$J( '.language_rules_change_response' ).html( 'Error' );
	});
}

function FetchLocalizationFromCrowdIn( ulQuicktextId )
{
	const eLanguage = document.getElementById( 'elanguage_to_pull' ).value;

	$J.ajax( {
		type: 'POST',
		url: "https://help.steampowered.com/ticketmaster/AjaxPullQuicktextLocalization/",
		data: {
			quicktextid: ulQuicktextId,
			elanguage: eLanguage,
		}
	} ).done( function( data )
	{
		$J( '#fetch_localization_from_crowdin_result' ).html( 'Successfully pulled translation from CrowdIn.' ).removeClass( 'failure' ).addClass( 'success' );
	} ).fail( function (xhr )
	{
		$J( '#fetch_localization_from_crowdin_result' ).html( 'Failed to pull translation from CrowdIn.' ).removeClass( 'success' ).addClass( 'failure' );
	});
}

function ShowCompletedProcesses( strReferenceCode )
{
	var $WaitDialog = ShowBlockingWaitDialog( 'Previously Completed', 'Loading Completed Processes' );

	$J.ajax({
		type: "GET",
		url: "https://help.steampowered.com/ticketmaster/AjaxCompletedProcess/",
		data: {
			reference_code: strReferenceCode
		}
	})
	.done( function( results )
	{
		// the page only sets up the tooltips it loaded with, so the history previews need theirs
		var $Processes = $J( '<div/>' ).html( results.html );
		BindHelpTooltip( $Processes.find( '[data-help-tooltip]' ) );
		ShowAlertDialog( "Previously Completed", $Processes );
	})
	.fail( function( data )
	{
		ShowAlertDialog( "Previously Completed", "Failed to load previously completed processes" );
	}).always( function()
	{
		$WaitDialog.Dismiss();
	});
}

// picks one of the computers the agent is signed into Steam on, and has it install the app
function ShowInstallOnClientDialog( unAppID )
{
	var strTitle = 'Install on a Steam Client';
	var $DialogContents = $J( '<div></div>' );
	var $Throbber = $J( "<div class=\"throbber\">\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t<\/div>" );
	$DialogContents.html( $Throbber );
	$Throbber.addClass( 'loading' );

	var $Select = $J( '<select name="client_instanceid"></select>' );
	var $Form = $J( '<form method="POST" action="https://help.steampowered.com/ticketmaster/AjaxInstallClientApp/"></form>' )
		.append( $J( '<input type="hidden" name="appid">' ).val( unAppID ), $Select );
	var $Dialog = ShowConfirmDialog( strTitle, $DialogContents, 'Install', 'Cancel' )
	.done( function()
	{
		var strMachine = $Select.find( 'option:selected' ).text();
		SubmitFormAndCallFunction_WaitDialog( $Form, strTitle, '', 'Couldn\'t start the install.', function() {
			ShowAlertDialog( strTitle, 'The install has started on %s.'.replace( '%s', strMachine ) );
		});
	});

	// hide the install button until there's a computer to pick
	var $InstallButton = $Dialog.GetContent().find( '.btn_green_white_innerfade.btn_medium' ).hide();

	$J.ajax({
		type: "GET",
		url: "https://help.steampowered.com/ticketmaster/AjaxGetClientSessions/"
	})
	.done( function( data )
	{
		if ( !data.sessions.length )
		{
			$DialogContents.text( 'You aren\'t signed into Steam on any computer. Sign in on the one you want to install on, then try again.' );
			return;
		}

		data.sessions.forEach( function( session ) {
			$Select.append( $J( '<option></option>' ).val( session.client_instanceid ).text( session.machine_name + ( session.os_name ? ' (' + session.os_name + ')' : '' ) ) );
		});
		$DialogContents.empty().append( $J( '<div></div>' ).text( 'Install this app on:' ), $Form );
		$InstallButton.show();
	})
	.fail( function()
	{
		$DialogContents.text( 'Couldn\'t get the computers you\'re signed into Steam on.' );
	});
}

// a depot manifest's files in a dialog, from the build review's depots table, with Windows executables highlighted
function ShowDepotManifestDialog( elButton )
{
	var data = elButton.dataset;
	var $DialogContents = $J( '<div class="buildreview_manifest"></div>' ).html( "<div class=\"throbber\">\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t\t<div><\/div>\n\t\t\t\t<\/div>" );
	var Modal = ShowDialog( '%1$s files (manifest %2$s)'.replace( '%1$s', data.label ).replace( '%2$s', data.manifestgid ), $DialogContents );

	$J.ajax({
		type: "GET",
		url: "https://help.steampowered.com/ticketmaster/AjaxGetDepotManifest/",
		data: { appid: data.appid, depotid: data.depotid, manifestgid: data.manifestgid }
	})
	.done( function( response )
	{
		$DialogContents.empty();
		if ( !response.files.length )
		{
			$DialogContents.text( 'This manifest has no files.' );
			return;
		}

		// the rest are on the manifest's Steamworks page, which the manifest link beside the button opens
		var bTruncated = response.numfiles > response.files.length;
		var strSummary = '%s files.'.replace( '%s', response.numfiles.toLocaleString() );
		if ( bTruncated )
			strSummary += ' ' + 'Showing the first %s.'.replace( '%s', response.files.length.toLocaleString() );
		var $Summary = $J( '<div></div>' ).text( strSummary );
		if ( bTruncated )
			$Summary.append( ' ', $J( '<a target="_blank" rel="noreferrer"></a>' ).attr( 'href', $J( elButton ).prev( 'a' ).attr( 'href' ) ).text( 'See them all in Steamworks' ) );

		var $Body = $J( '<tbody></tbody>' );
		response.files.forEach( function( file ) {
			$Body.append( $J( '<tr></tr>' ).toggleClass( 'buildreview_manifest_exe', file.exe ).append(
				$J( '<td></td>' ).text( file.name ),
				$J( '<td class="buildreview_nowrap"></td>' ).text( file.size )
			) );
		});

		var $Table = $J( '<table class="buildreview_table"></table>' ).append(
			$J( '<thead></thead>' ).append( $J( '<tr></tr>' ).append(
				$J( '<th></th>' ).text( 'File' ),
				$J( '<th></th>' ).text( 'Size' )
			) ),
			$Body
		);
		$DialogContents.append( $Summary, $J( '<div class="buildreview_manifest_files"></div>' ).append( $Table ) );
		Modal.AdjustSizing();
	})
	.fail( function( jqXHR )
	{
		var eResult = jqXHR.responseJSON && jqXHR.responseJSON.eresult;
		$DialogContents.empty().append( $J( '<div class="blocking_error"></div>' ).text( 'Couldn\'t load the manifest\'s files (error %s).'.replace( '%s', eResult || jqXHR.status ) ) );
	});
}

// support report side panel on a ticket
// for the tabbed assistants (store page and build review); framed pages load the first time their tab is opened, not with the ticket
function ShowAssistantTab( element, index )
{
	var parent = $J( element ).closest( '.requesttype_assistant' );
	parent.find( '.storepagereview_tabs .store_section_tab' ).each( function( iTab ) {
		$J( this ).toggleClass( 'store_section_tab_selected', iTab == index );
	});
	parent.find( '.storepagereview_tab_data' ).each( function( iContents ) {
		$J( this ).toggle( iContents == index );
	});
	parent.find( '.storepagereview_tab_data' ).eq( index ).find( 'iframe[data-src]' ).each( function() {
		this.src = this.dataset.src;
		this.removeAttribute( 'data-src' );
	});
	return false;
}

// Steam's trailer manifests can list sheets of thumbnails in a grid (DASH-IF's thumbnail_tile scheme, which Video.js doesn't
// read). Hovering the progress bar shows the one for that time, as Steam's own trailer player does (mpdparser.ts GetThumbnail).
function StorePageReview_AddTrailerThumbnails( player, strManifest )
{
	$J.ajax( { url: strManifest, dataType: 'xml' } ).done( function( xml ) {
		var $Adaptation = $J( xml ).find( 'AdaptationSet' ).filter( function() {
			return this.getAttribute( 'contentType' ) === 'image' || $J( this ).children( 'ContentComponent[contentType="image"]' ).length > 0;
		}).first();
		var $Representation = $Adaptation.children( 'Representation' ).first();
		var $Template = $Representation.children( 'SegmentTemplate' );
		if ( !$Template.length )
			$Template = $Adaptation.children( 'SegmentTemplate' );

		var rgGrid = ( $Representation.children( 'EssentialProperty[schemeIdUri="http://dashif.org/guidelines/thumbnail_tile"]' ).attr( 'value' ) || '' ).split( 'x' ).map( Number );
		var nColumns = rgGrid[0];
		var nRows = rgGrid[1];
		var flSheetSeconds = Number( $Template.attr( 'duration' ) ) / ( Number( $Template.attr( 'timescale' ) ) || 1 );
		var strMedia = $Template.attr( 'media' );
		var nWidth = 160;
		var nHeight = Math.round( nWidth * ( $Representation.attr( 'height' ) / nRows ) / ( $Representation.attr( 'width' ) / nColumns ) );
		if ( !nColumns || !nRows || !flSheetSeconds || !strMedia || !nHeight || player.isDisposed() )
			return;

		var seekBar = player.controlBar.progressControl.seekBar;
		var $Thumbnail = $J( '<div class="storepagereview_trailerthumb">' )
			.css( { width: nWidth, height: nHeight, 'background-size': ( nWidth * nColumns ) + 'px ' + ( nHeight * nRows ) + 'px' } )
			.appendTo( seekBar.el() );
		// the thumbnail shows over the whole progress control, not just the thin seek bar in its middle
		player.controlBar.progressControl.on( 'mousemove', function( event ) {
			var flSeconds = Math.min( seekBar.calculateDistance( event ) * player.duration(), player.duration() - 0.001 );
			var iSheet = Math.floor( flSeconds / flSheetSeconds );
			var iImage = Math.min( Math.floor( ( flSeconds / flSheetSeconds - iSheet ) * nColumns * nRows ), nColumns * nRows - 1 );
			var nNumber = Number( $Template.attr( 'startNumber' ) || 1 ) + iSheet;
			var strURL = strMedia.replace( '$RepresentationID$', $Representation.attr( 'id' ) )
				.replace( /\$Number(?:%0?(\d+)d)?\$/g, function( strMatch, strWidth ) { return String( nNumber ).padStart( Number( strWidth ) || 0, '0' ); } );

			// centred on the pointer, but kept within the progress bar
			var nBarWidth = seekBar.el().getBoundingClientRect().width;
			var nLeft = Math.max( 0, Math.min( nBarWidth - nWidth, seekBar.calculateDistance( event ) * nBarWidth - nWidth / 2 ) );
			$Thumbnail.css( {
				'background-image': 'url("' + new URL( strURL, strManifest ).href + '")',
				'background-position': ( -( iImage % nColumns ) * nWidth ) + 'px ' + ( -Math.floor( iImage / nColumns ) * nHeight ) + 'px',
				left: nLeft,
			});
		});
	});
}

function StorePageReview_ScrollToTop( element )
{
	$J( element ).closest( '.requesttype_assistant' ).prev( '.requesttype_assistant_header' )[0].scrollIntoView( { behavior: 'smooth' } );
	return false;
}

// an assistant's back to top button shows once its top has scrolled off the page
$J( window ).off( 'scroll.storepagereviewtotop' ).on( 'scroll.storepagereviewtotop', function() {
	$J( '.storepagereview_totop' ).each( function() {
		$J( this ).toggleClass( 'shown', $J( this ).closest( '.requesttype_assistant' )[0].getBoundingClientRect().top < 0 );
	});
});

// animated images in store page text pause and resume on click, like on the store; a gif's poster is its paused frame
$J( document ).off( 'click.storepagereviewanimated' ).on( 'click.storepagereviewanimated', '.storepagereview_bbcode .bb_img_ctn > video, .storepagereview_bbcode .bb_img_ctn > picture', function() {
	var bPaused = !$J( this ).parent().hasClass( 'paused' );
	$J( this ).parent().toggleClass( 'paused', bPaused );
	if ( this.tagName === 'VIDEO' )
	{
		if ( bPaused )
			this.pause();
		else
			this.play();
		return;
	}

	var $Source = $J( this ).children( 'source' );
	if ( bPaused )
		$Source.data( 'animated', $Source.attr( 'srcset' ) ).attr( 'srcset', $J( this ).children( 'img' ).attr( 'src' ) );
	else
		$Source.attr( 'srcset', $Source.data( 'animated' ) );
});

// image tiles open full size in a dialog that steps through the other images on the same tab; modified clicks still open a new tab
$J( document ).off( 'click.storepagereviewimages' ).on( 'click.storepagereviewimages', '.storepagereview_asset > a', function( event ) {
	if ( event.ctrlKey || event.shiftKey || event.metaKey || event.altKey )
		return;

	event.preventDefault();
	StorePageReview_ShowImages( this );
});

function StorePageReview_ShowImages( elLink )
{
	var $Links = $J( elLink ).closest( '.storepagereview_tab_data' ).find( '.storepagereview_asset > a' );
	var iShown = $Links.index( elLink );
	var $Bar = $J( '<div class="storepagereview_viewerbar">' );
	var $Image = $J( '<img class="storepagereview_viewerimage">' );
	// holds a Video.js player while a trailer is shown; disposing the player removes its video element
	var $VideoBox = $J( '<div class="storepagereview_viewervideo">' ).hide();
	var $Stage = $J( '<div class="storepagereview_viewerstage">' ).append( $Image, $VideoBox );
	var Modal = ShowDialog( ' ', $J( '<div>' ).append( $Bar, $Stage ) );
	Modal.GetContent().addClass( 'storepagereview_viewer' );
	Modal.OnResize( function( nWidth, nHeight ) {
		var $Arrows = $Stage.children( 'button' );
		var nMaxWidth = nWidth - ( $Arrows.outerWidth( true ) + parseInt( $Stage.css( 'column-gap' ) ) ) * $Arrows.length;
		$Image.css( { 'max-width': nMaxWidth, 'max-height': nHeight - 60 } );

		// trailers are 16:9, so the largest 16:9 box that fits
		$VideoBox.css( { 'width': Math.min( nMaxWidth, ( nHeight - 60 ) * 16 / 9 ), 'height': Math.min( nHeight - 60, nMaxWidth * 9 / 16 ) } );
	});
	$Image.on( 'load', function() { Modal.AdjustSizing(); } );

	var player = null;
	var fnStopVideo = function() {
		if ( !player )
			return;

		player.dispose();
		player = null;
	};

	var fnShow = function( iImage ) {
		iShown = ( iImage + $Links.length ) % $Links.length;
		var $Tile = $Links.eq( iShown ).closest( '.storepagereview_asset' );
		Modal.GetContent().find( '.title_text' ).text( "%1$s (%2$s of %3$s)"			.replace( '%1$s', $Tile.attr( 'data-report-label' ) || $Tile.children( '.storepagereview_label' ).text() ).replace( '%2$s', iShown + 1 ).replace( '%3$s', $Links.length ) );
		var strManifest = $Links.eq( iShown ).attr( 'data-trailer-manifest' );
		fnStopVideo();
		$Image.toggle( !strManifest );
		$VideoBox.toggle( !!strManifest );
		if ( strManifest )
		{
			player = videojs( $J( '<video class="video-js" controls>' ).appendTo( $VideoBox )[0], { autoplay: true } );
			player.src( { src: strManifest, type: 'application/dash+xml' } );
			StorePageReview_AddTrailerThumbnails( player, strManifest );
		}
		else
		{
			$Image.attr( 'src', $Links.eq( iShown ).attr( 'href' ) );
		}

		// a copy of the tile's report button, click handler included, so outcomes can be recorded against the image from here
		$Bar.children( '.reportAnchorTrigger' ).remove();
		$Bar.append( $Tile.children( '.reportAnchorTrigger' ).clone( true ) );
	};

	if ( $Links.length > 1 )
	{
		$Stage.prepend( $J( '<button type="button" class="storepagereview_viewerarrow">&lsaquo;</button>' ).on( 'click', function() { fnShow( iShown - 1 ); } ) );
		$Stage.append( $J( '<button type="button" class="storepagereview_viewerarrow">&rsaquo;</button>' ).on( 'click', function() { fnShow( iShown + 1 ); } ) );
		Modal.GetContent().on( 'keydown', function( event ) {
			if ( $J( event.target ).is( 'input, textarea, select' ) )
				return;
			if ( event.which == 37 )
				fnShow( iShown - 1 );
			else if ( event.which == 39 )
				fnShow( iShown + 1 );
		});
	}

	// the step popover moves into this dialog while it's open, so get it out before the dialog is removed
	Modal.always( function() {
		fnStopVideo();
		ReportPanel.CloseAnchorPopover();
	});
	fnShow( iShown );
	Modal.AdjustSizing();
}

// a localized store page text or image's language links swap in that language's version of everything on the tab that has
// one; the rest go back to the version they started with. An image's report button goes with the version it was on, so
// the swapped in one needs its own.
function StorePageReview_ShowLanguage( element )
{
	var strLanguage = element.dataset.language;
	var $Tab = $J( element ).closest( '.storepagereview_tab_data' );

	$Tab.find( '.storepagereview_localized' ).each( function( i, elItem ) {
		var $Versions = $J( elItem ).children( 'template' );
		var $Version = $Versions.filter( function() { return this.dataset.language === strLanguage; } );
		if ( !$Version.length )
			$Version = $Versions.filter( function() { return this.dataset.language === elItem.dataset.defaultLanguage; } );

		// one already showing it is left alone, so it keeps its state, like a paused gif
		var $Shown = $J( elItem ).children( '.storepagereview_localizedshown' );
		var strShownLanguage = $Shown.find( '.storepagereview_activelanguage' ).attr( 'data-language' );
		if ( strShownLanguage !== $Version.attr( 'data-language' ) )
			$Shown.html( $Version.html() );
	});
	ReportPanel.UpdateAnchorTriggers();
	ReportPanel.ShowSavedFlags();
	return false;
}

// the framed content survey export sends its height, so the frame fits it instead of scrolling
window.addEventListener( 'message', function( event ) {
	if ( event.origin !== new URL( "https:\/\/partner.steamgames.com\/", window.location.href ).origin || !event.data || !event.data.nSurveyExportHeight )
		return;

	$J( 'iframe.storepagereview_surveyexport' ).each( function() {
		if ( this.contentWindow === event.source )
			this.style.height = event.data.nSurveyExportHeight + 'px';
	});
});

function InitReportPanel( strReferenceCode, strAssetBaseURL )
{
	ReportPanel.strReferenceCode = strReferenceCode;
	ReportPanel.strAssetBaseURL = strAssetBaseURL;
	ReportPanel.elLastFocused = null;
	ReportPanel.elAnchorTriggerOpen = null;
	ReportPanel.target = null;

	$J( 'li.reportStep' ).each( function() {
		var rgTargets = JSON.parse( this.dataset.targets || '[]' );
		$J( this ).data( 'targets', Array.isArray( rgTargets ) ? rgTargets : [] );
	});

	$J( '.reportTrainingForm' ).each( function() {
		HelpRequestPage.InitHelpRequestAttachmentUpload( $J( this ) );
	});

	$J( '#openReportBtn' ).on( 'click', function() { ReportPanel.SetOpen( true ); } );
	$J( '#closeReportBtn' ).on( 'click', function() { ReportPanel.SetOpen( false ); } );
	$J( '#reportSelector' ).on( 'change', ReportPanel.ShowSelectedTemplate );

	var SetPanelWidth = function( nWidth ) {
		// reportPanelWidth is a CSS variable which the ticketmaster page body, report panel, and resize handle all follow
		// leave at least 550px width for the page body
		document.documentElement.style.setProperty( '--reportPanelWidth', Math.max( 320, Math.min( nWidth, window.innerWidth - 550 ) ) + 'px' );
	};

	try {
		// load previous panel width from local storage if it exists
		var nSavedWidth = parseInt( localStorage.getItem( 'ticketmaster_reportPanelWidth' ), 10 );
		if ( nSavedWidth )
			SetPanelWidth( nSavedWidth );
	}
	catch ( e ) {
	}

	// listen to resizer events
	var elResizer = document.getElementById( 'reportPanelResizer' );
	var nStartingPanelWidth = 0;
	var nStartX = 0; // drag starting position
	elResizer.addEventListener( 'pointerdown', function( event ) {
		if ( event.button !== 0 )
			return;
		event.preventDefault();
		nStartingPanelWidth = parseInt( getComputedStyle( document.documentElement ).getPropertyValue( '--reportPanelWidth' ), 10 ) || 420;
		nStartX = event.clientX;
		elResizer.setPointerCapture( event.pointerId );
		document.body.classList.add( 'reportPanelResizing' );
	});
	elResizer.addEventListener( 'pointermove', function( event ) {
		if ( elResizer.hasPointerCapture( event.pointerId ) )
			SetPanelWidth( nStartingPanelWidth + nStartX - event.clientX );
	});
	elResizer.addEventListener( 'lostpointercapture', function() {
		document.body.classList.remove( 'reportPanelResizing' );
		// save the panel width to local storage
		try {
			localStorage.setItem( 'ticketmaster_reportPanelWidth', parseInt( document.documentElement.style.getPropertyValue( '--reportPanelWidth' ), 10 ) );
		}
		catch ( e ) {
		}
	});

	// NextPrev swaps tickets in without a page load, so replace the document handler rather than adding another
	$J( document ).off( 'input.reportPanel' ).on( 'input.reportPanel', '.reportOutcomeCustom', function() {
		this.style.height = 'auto';
		this.style.height = this.scrollHeight + 'px';
	});
	$J( document ).off( 'change.reportPanel' ).on( 'change.reportPanel', '.reportOutcome', function() { ReportPanel.OnOutcomeChanged( this ); } );
	$J( document ).off( 'input.reportSearch' ).on( 'input.reportSearch', '.reportSearch', function() { ReportPanel.FilterOutcomes( $J( this ).closest( '.reportTrainingForm, .reportAnchorPopover' ), this.value ); } );
	$J( document ).off( 'mouseup.reportPanel' ).on( 'mouseup.reportPanel', ReportPanel.OnMouseUp );
	// in the reply box and the Pass/Fail dialog
	$J( document ).off( 'click.reportPanel' ).on( 'click.reportPanel', '.reportOptionalKeep, .reportOptionalRemove', function() { ReportPanel.OnOptionalTextControl( this ); } );

	// the page is rendered from the last save, so that's what the report is compared against. Unsaved changes kept from
	// earlier in this tab then go back on top. Attachments are added and removed by the shared upload code, so their list
	// is watched instead.
	$J( '.reportTrainingForm' ).each( function() {
		$J( this ).data( 'savedState', ReportPanel.GetReportStateKey( $J( this ) ) );
		ReportPanel.RestoreDraft( $J( this ) );
		$J( this ).find( 'ul.attached_file_list' ).each( function() {
			new MutationObserver( ReportPanel.UpdateUnsavedIndicator ).observe( this, { childList: true } );
		});
	});
	$J( document ).off( 'input.reportUnsaved change.reportUnsaved' ).on( 'input.reportUnsaved change.reportUnsaved', '.reportTrainingForm, #reportAnchorPopover', ReportPanel.UpdateUnsavedIndicator );

	$J( '.reportOutcome' ).each( function() { ReportPanel.RenderOutcomeTargets( this ); } );
	ReportPanel.UpdateAnchorTriggers();
	ReportPanel.ShowSavedFlags();
	ReportPanel.UpdateUnsavedIndicator();
}

var ReportPanel = {
	strReferenceCode: null,
	strAssetBaseURL: '',
	elLastFocused: null,
	elAnchorTriggerOpen: null,
	mapEnglishPlaceholders: {},

	// { anchor, item, lang, quote } that outcomes ticked in the open popover are recorded against
	target: null,

	SetOpen: function( bOpen )
	{
		var strOpen = String( bOpen );
		$J( '#reportPanel' ).attr( 'data_open', strOpen );
		$J( '#openReportBtn' ).attr( { data_open: strOpen, 'aria-expanded': strOpen } );

		$J( document ).off( 'keydown.reportPanel' );
		if ( bOpen )
		{
			ReportPanel.elLastFocused = document.activeElement;
			$J( '#closeReportBtn' ).trigger( 'focus' );
			$J( document ).on( 'keydown.reportPanel', function( event ) {
				if ( event.key === 'Escape' )
					ReportPanel.SetOpen( false );
			});
		}
		else if ( ReportPanel.elLastFocused && typeof ReportPanel.elLastFocused.focus === 'function' )
		{
			ReportPanel.elLastFocused.focus();
		}
	},

	ShowSelectedTemplate: function()
	{
		$J( '.renderedReport' ).hide();
		$J( '#reportTemplate_' + $J( '#reportSelector' ).val() ).show();
		ReportPanel.UpdateAnchorTriggers();
	},

	// steps are moved into the popover rather than copied, so the popover and the side panel always share one set of inputs
	OpenAnchorPopover: function( elTrigger, elAsset, rgAnchors, target )
	{
		var bWasOpenForTrigger = ReportPanel.elAnchorTriggerOpen === elTrigger;
		ReportPanel.CloseAnchorPopover();
		if ( bWasOpenForTrigger )
			return;

		ReportPanel.target = target;
		var $Popover = $J( '#reportAnchorPopover' );
		var $Target = $Popover.children( '.reportAnchorPopoverTarget' ).empty().toggle( !!target );
		if ( target )
			$Target.text( 'Outcomes ticked here are recorded against:' ).append( ReportPanel.CreateTargetChip( target ) );

		var $Steps = ReportPanel.GetStepsForAnchors( rgAnchors );
		$Steps.each( function() {
			var $Placeholder = $J( '<li class="reportStepPlaceholder">' ).attr( 'value', this.value ).text( 'Open next to the assistant' );
			$J( this ).before( $Placeholder ).data( 'placeholder', $Placeholder );
		});
		$Popover.children( 'ol' ).append( $Steps );
		$Steps.find( '.reportOutcome' ).each( function() { ReportPanel.RenderOutcomeTargets( this ); } );
		$Popover.children( '.reportSearch' ).val( '' );
		ReportPanel.FilterOutcomes( $Popover, '' );

		// a modal dialog makes everything outside it unclickable, so open inside the dialog when the trigger is in one
		$Popover.appendTo( $J( elTrigger ).closest( 'dialog' ).get( 0 ) || document.body ).show();
		var nScrollTop = $J( window ).scrollTop();
		var nTop = Math.max( nScrollTop + 16, Math.min( $J( elTrigger ).offset().top, nScrollTop + $J( window ).height() - $Popover.outerHeight() - 16 ) );
		$Popover.offset( { left: Math.max( $J( window ).scrollLeft() + 16, $J( elAsset ).offset().left - $Popover.outerWidth() - 8 ), top: nTop } );
		ReportPanel.elAnchorTriggerOpen = elTrigger;
		RegisterPopupDismissal( ReportPanel.CloseAnchorPopover, $Popover );
	},

	CloseAnchorPopover: function()
	{
		var $Popover = $J( '#reportAnchorPopover' );
		UnregisterPopupDismissal( $Popover );
		ReportPanel.target = null;
		var $Steps = $Popover.find( 'li.reportStep' );
		$Steps.each( function() {
			$J( this ).data( 'placeholder' ).replaceWith( this );
		});
		$Steps.find( '.reportOutcome' ).each( function() { ReportPanel.RenderOutcomeTargets( this ); } );
		$J( '.reportTrainingForm .reportSearch' ).each( function() { ReportPanel.FilterOutcomes( $J( this ).closest( '.reportTrainingForm' ), this.value ); } );
		$Popover.hide().appendTo( document.body );
		ReportPanel.elAnchorTriggerOpen = null;
	},

	// steps of the selected report template anchored to any of these, including any in the popover right now
	GetStepsForAnchors: function( rgAnchors )
	{
		return $J( '#reportTemplate_' + $J( '#reportSelector' ).val() + ' li.reportStep, #reportAnchorPopover li.reportStep' ).filter( function() {
			return this.dataset.anchors.split( ',' ).some( function( s ) { return rgAnchors.includes( s.trim() ); } );
		});
	},

	// a trigger on each assistant anchor that a step of the selected report template lists. Items (an asset, a screenshot)
	// also take the steps anchored to the sections they're in, and outcomes ticked from their trigger are recorded against them.
	UpdateAnchorTriggers: function()
	{
		ReportPanel.CloseAnchorPopover();
		$J( '.reportAnchorTrigger, .reportSelectionTrigger' ).remove();

		$J( '[data-report-anchor], [data-report-item]' ).each( function() {
			var $Anchors = $J( this ).filter( '[data-report-anchor]' );
			if ( this.dataset.reportItem )
				$Anchors = $Anchors.add( $J( this ).parents( '[data-report-anchor]' ) );
			var rgAnchors = $Anchors.map( function() { return this.dataset.reportAnchor; } ).get();

			var $Steps = ReportPanel.GetStepsForAnchors( rgAnchors );
			if ( !$Steps.length )
				return;

			var target = null;
			if ( this.dataset.reportItem )
				target = { anchor: $J( this ).closest( '[data-report-anchor]' ).attr( 'data-report-anchor' ), item: this.dataset.reportItem, lang: this.dataset.reportLang };
			if ( this.dataset.reportName )
				target.name = this.dataset.reportName;

			var strStepNumbers = $Steps.map( function() { return this.value; } ).get().join( ', ' );
			var $Trigger = $J( '<button type="button" class="reportAnchorTrigger btn_small btnv6_blue_hoverfade">' )
				.append( $J( '<span>' ).text( 'Report: Step %1$s'.replace( '%1$s', strStepNumbers ) ) )
				.on( 'click', function() { ReportPanel.OpenAnchorPopover( this, this.parentNode, rgAnchors, target ); } );
			$J( this ).prepend( $Trigger );
		});
	},

	// marks what the saved report flagged, so a resubmission can be re-reviewed from where the last review left off. Reads the
	// outcomes ticked and the targets recorded when the page loaded, not the panel's current state.
	ShowSavedFlags: function()
	{
		$J( '.reportSavedFlag' ).removeAttr( 'title' ).removeClass( 'reportSavedFlag' );
		var bHighlight = !!( window.CSS && CSS.highlights );
		var rgRanges = [];
		var mapOutcomes = new Map();

		// flags the elements and the tabs they're on. When the element is a tab's entire content, only the tab is flagged,
		// rather than outlining everything in it.
		var fnFlag = function( $Elements, rgOutcomes )
		{
			$Elements.each( function() {
				var rgAnchors = $J( this ).parents( '[data-report-anchor]' ).addBack( '[data-report-anchor]' ).map( function() { return this.dataset.reportAnchor; } ).get();
				var $Tabs = $J( '[data-report-tab]' ).filter( function() { return rgAnchors.includes( this.dataset.reportTab ); } );
				var strAnchor = this.dataset.reportAnchor;
				var $Flagged = $Tabs.is( function() { return this.dataset.reportTab === strAnchor; } ) ? $Tabs : $Tabs.add( this );
				$Flagged.addClass( 'reportSavedFlag' ).each( function() {
					var rgTitle = mapOutcomes.get( this ) || [];
					rgOutcomes.forEach( function( strOutcome ) { if ( !rgTitle.includes( strOutcome ) ) rgTitle.push( strOutcome ); } );
					mapOutcomes.set( this, rgTitle );
				});
			});
		};

		$J( '.renderedReport li.reportStep, #reportAnchorPopover li.reportStep' ).each( function() {
			var $Ticked = $J( this ).find( '.reportOutcome' ).filter( function() { return this.defaultChecked; } );
			if ( !$Ticked.length )
				return;

			var fnOutcomeName = function( strValue ) {
				return $Ticked.filter( function() { return this.value === strValue; } ).closest( 'label' ).text().trim() || strValue;
			};
			var rgOutcomes = $Ticked.map( function() { return fnOutcomeName( this.value ); } ).get();
			var rgStepAnchors = this.dataset.anchors.split( ',' ).map( function( s ) { return s.trim(); } );
			fnFlag( $J( '[data-report-anchor]' ).filter( function() { return rgStepAnchors.includes( this.dataset.reportAnchor ); } ), rgOutcomes );

			var rgTargets = JSON.parse( this.getAttribute( 'data-targets' ) || '[]' );
			( Array.isArray( rgTargets ) ? rgTargets : [] ).forEach( function( target ) {
				var rgOutcome = [ fnOutcomeName( target.outcome ) ];
				if ( !target.quote )
				{
					// an item in a language that isn't shown flags that language's link, next to the version that is
					var fnIsItem = function() { return this.dataset.reportItem === target.item; };
					var $Item = $J( '[data-report-item]' ).filter( fnIsItem );
					if ( !$Item.length )
					{
						$Item = $J( '.storepagereview_localized' ).filter( function() { return $J( this ).children( 'template' ).is( function() { return $J( this.content.querySelectorAll( '[data-report-item]' ) ).is( fnIsItem ); } ); } )
							.children( '.storepagereview_localizedshown' ).find( 'a[data-language]' ).filter( function() { return this.dataset.language === target.lang; } );
					}
					fnFlag( $Item, rgOutcome );
					return;
				}

				$J( '[data-report-text]' ).filter( function() { return this.dataset.reportText === target.item; } ).each( function() {
					// a quote in a language that isn't shown flags that language's link
					if ( this.dataset.reportLang !== target.lang )
					{
						fnFlag( $J( this ).find( 'a[data-language]' ).filter( function() { return this.dataset.language === target.lang; } ), rgOutcome );
						return;
					}

					// text that no longer has the quote in it has changed since, so the whole of it is flagged instead
					var range = bHighlight ? ReportPanel.FindQuoteRange( this, target.quote ) : null;
					if ( range )
						rgRanges.push( range );
					fnFlag( range ? $J( this ).parents( '[data-report-anchor]' ).last() : $J( this ), rgOutcome );
				});
			});
		});

		// long text gets no tooltip
		mapOutcomes.forEach( function( rgTitle, el ) {
			if ( !el.dataset.reportText )
				el.title = 'Flagged in the saved report:\n' + rgTitle.join( '\n' );
		});

		if ( bHighlight )
		{
			var highlight = new Highlight();
			rgRanges.forEach( function( range ) { highlight.add( range ); } );
			CSS.highlights.set( 'reportSavedFlag', highlight );
		}
	},

	// the text in el without whitespace, which differs between the page, a selection of it and the editor, and the range
	// in el of any part of it
	GetTextWithoutWhitespace: function( el )
	{
		var strText = '';
		var rgChars = [];
		var walker = document.createTreeWalker( el, NodeFilter.SHOW_TEXT );
		for ( var node = walker.nextNode(); node; node = walker.nextNode() )
		{
			for ( var i = 0; i < node.data.length; i++ )
			{
				if ( /\s/.test( node.data[i] ) )
					continue;
				strText += node.data[i];
				rgChars.push( { node: node, offset: i } );
			}
		}

		return {
			strText: strText,
			GetRange: function( iStart, iEnd )
			{
				var start = rgChars[iStart], end = rgChars[iEnd - 1];
				var range = document.createRange();
				range.setStart( start.node, start.offset );
				range.setEnd( end.node, end.offset + 1 );
				return range;
			}
		};
	},

	// the quote's range in elText, ignoring whitespace: a selection's text has line breaks between blocks that the page's text doesn't
	FindQuoteRange: function( elText, strQuote )
	{
		var text = ReportPanel.GetTextWithoutWhitespace( elText );
		var strFind = strQuote.replace( /\s+/g, '' );
		var iStart = text.strText.indexOf( strFind );
		return iStart < 0 ? null : text.GetRange( iStart, iStart + strFind.length );
	},

	// offers to record highlighted store page text against an outcome of the steps anchored to where it is
	OnMouseUp: function( event )
	{
		if ( $J( event.target ).closest( '.reportSelectionTrigger, #reportAnchorPopover' ).length )
			return;
		$J( '.reportSelectionTrigger' ).remove();

		var selection = window.getSelection();
		var strQuote = selection.toString().trim();
		if ( !strQuote )
			return;

		var fnTextOf = function( node ) { return $J( node.nodeType === Node.ELEMENT_NODE ? node : node.parentNode ).closest( '[data-report-text]' ); };
		var $Text = fnTextOf( selection.anchorNode );
		if ( !$Text.length || $Text[0] !== fnTextOf( selection.focusNode )[0] )
			return;

		var rgAnchors = $Text.parents( '[data-report-anchor]' ).map( function() { return this.dataset.reportAnchor; } ).get();
		if ( !ReportPanel.GetStepsForAnchors( rgAnchors ).length )
			return;

		var target = {
			anchor: rgAnchors[0],
			item: $Text.attr( 'data-report-text' ),
			lang: $Text.attr( 'data-report-lang' ),
			quote: strQuote.substring( 0, 1000 )
		};
		// a selection ending at the start of a line also has an empty rect there
		var rgRects = Array.prototype.filter.call( selection.getRangeAt( 0 ).getClientRects(), function( rect ) { return rect.width > 0; } );
		var rect = rgRects.length ? rgRects[ rgRects.length - 1 ] : selection.getRangeAt( 0 ).getBoundingClientRect();
		var $Trigger = $J( '<button type="button" class="reportSelectionTrigger btn_small btnv6_blue_hoverfade">' )
			.append( $J( '<span>' ).text( 'Add to report' ) )
			.on( 'click', function() { ReportPanel.OpenAnchorPopover( this, $Text[0], rgAnchors, target ); } )
			.appendTo( document.body );
		$Trigger.css( { left: Math.max( 0, rect.right - $Trigger.outerWidth() ) + window.pageXOffset, top: rect.bottom + window.pageYOffset + 4 } );
	},

	OnOutcomeChanged: function( elOutcome )
	{
		var $Step = $J( elOutcome ).closest( 'li.reportStep' );
		if ( !elOutcome.checked )
			$Step.data( 'targets', $Step.data( 'targets' ).filter( function( target ) { return target.outcome !== elOutcome.value; } ) );
		else if ( ReportPanel.target && $J( elOutcome ).closest( '#reportAnchorPopover' ).length )
			ReportPanel.AddTarget( elOutcome );
		ReportPanel.RenderOutcomeTargets( elOutcome );
	},

	BSameTarget: function( a, b )
	{
		return a.anchor === b.anchor && a.item === b.item && a.lang === b.lang && a.quote === b.quote;
	},

	AddTarget: function( elOutcome )
	{
		var rgTargets = $J( elOutcome ).closest( 'li.reportStep' ).data( 'targets' );
		var bAlreadyAdded = rgTargets.some( function( target ) { return target.outcome === elOutcome.value && ReportPanel.BSameTarget( target, ReportPanel.target ); } );
		if ( !bAlreadyAdded )
			rgTargets.push( $J.extend( { outcome: elOutcome.value }, ReportPanel.target ) );
		ReportPanel.UpdateUnsavedIndicator();
	},

	CreateTargetChip: function( target )
	{
		var $Chip = $J( '<span class="reportTarget">' );
		if ( target.quote )
		{
			$Chip.attr( 'title', target.quote ).append( $J( '<q>' ).text( target.quote ) );
		}
		else if ( target.name )
		{
			$Chip.attr( 'title', target.name ).text( target.name );
		}
		else
		{
			var strURL = ReportPanel.strAssetBaseURL + target.item;
			$Chip.attr( 'title', target.item ).append( $J( '<a target="_blank" rel="noreferrer">' ).attr( 'href', strURL ).append( $J( '<img>' ).attr( 'src', strURL ) ) );
		}
		return $Chip;
	},

	// chips for what this outcome is recorded against, under its checkbox
	RenderOutcomeTargets: function( elOutcome )
	{
		var $Label = $J( elOutcome ).closest( 'label' );
		var $List = $Label.next( '.reportOutcomeTargets' ).empty();

		var $Step = $J( elOutcome ).closest( 'li.reportStep' );
		var rgTargets = ( $Step.data( 'targets' ) || [] ).filter( function( target ) { return target.outcome === elOutcome.value; } );
		var bCanAdd = elOutcome.checked && ReportPanel.target && $J( elOutcome ).closest( '#reportAnchorPopover' ).length
			&& !rgTargets.some( function( target ) { return ReportPanel.BSameTarget( target, ReportPanel.target ); } );
		if ( !rgTargets.length && !bCanAdd )
		{
			$List.remove();
			return;
		}
		if ( !$List.length )
			$List = $J( '<div class="reportOutcomeTargets">' ).insertAfter( $Label );

		// these buttons are re-rendered away before the click reaches the popover's dismissal handler, which would then see a click outside it
		rgTargets.forEach( function( target ) {
			var $Remove = $J( '<button type="button" class="reportTargetRemove">×</button>' )
				.attr( 'aria-label', 'Remove' )
				.on( 'click', function( event ) {
					event.stopPropagation();
					$Step.data( 'targets', $Step.data( 'targets' ).filter( function( other ) { return other !== target; } ) );
					ReportPanel.RenderOutcomeTargets( elOutcome );
					ReportPanel.UpdateUnsavedIndicator();
				});
			$List.append( ReportPanel.CreateTargetChip( target ).append( $Remove ) );
		});

		// a chip-shaped button previewing what would be added, after the chips already recorded
		if ( bCanAdd )
		{
			$List.append( $J( '<button type="button" class="reportTarget reportTargetAdd">' )
				.append( $J( '<span class="reportTargetAddIcon">+</span>' ), ReportPanel.CreateTargetChip( ReportPanel.target ).find( 'img, q' ), $J( '<span>' ).text( 'Add' ) )
				.on( 'click', function( event ) {
					event.stopPropagation();
					ReportPanel.AddTarget( elOutcome );
					ReportPanel.RenderOutcomeTargets( elOutcome );
				}));
		}
	},

	// steps move between the side panel and the popover, so each filter is reapplied to the steps it gets back
	FilterOutcomes: function( $Container, strFilter )
	{
		strFilter = strFilter.trim().toLowerCase();
		$Container.find( 'li.reportStep' ).each( function() {
			var bAnyShown = false;

			// a matching parent shows all its children, and a matching child keeps its parent shown for context
			$J( this ).find( '.outcomeParent' ).closest( 'label' ).each( function() {
				var $Children = $J( this ).nextUntil( 'label', '.outcomeChildren' );
				var bParentMatches = ReportPanel.BOutcomeMatches( this, strFilter );
				var bAnyChildShown = false;
				$Children.find( 'label' ).each( function() {
					var bChildShown = bParentMatches || ReportPanel.BOutcomeMatches( this, strFilter );
					$J( this ).next( '.reportOutcomeTargets' ).addBack().toggle( bChildShown );
					bAnyChildShown = bAnyChildShown || bChildShown;
				});

				var bShown = bParentMatches || bAnyChildShown;
				$J( this ).next( '.reportOutcomeTargets' ).addBack().add( $Children ).toggle( bShown );
				bAnyShown = bAnyShown || bShown;
			});

			$J( this ).toggle( strFilter === '' || bAnyShown );
		});
	},

	BOutcomeMatches: function( elLabel, strFilter )
	{
		return $J( elLabel ).children( 'span' ).text().toLowerCase().indexOf( strFilter ) !== -1;
	},

	// unticks every outcome in the report elLink is in and drops their targets, leaving the save to the agent
	ClearReport: function( elLink )
	{
		ShowConfirmDialog( 'Clear Report', 'Uncheck every outcome in this report and remove what each was recorded against? Notes, custom fields and attachments are kept.  You will still need to save the report to keep this change.', 'Clear Report' ).done( function() {
			// the popover holds some of the report's steps while it's open
			ReportPanel.CloseAnchorPopover();

			var $Steps = $J( elLink ).closest( '.renderedReport' ).find( 'li.reportStep' );
			$Steps.find( '.reportOutcome' ).prop( 'checked', false );
			$Steps.each( function() { $J( this ).data( 'targets', [] ); } );
			$Steps.find( '.reportOutcome' ).each( function() { ReportPanel.RenderOutcomeTargets( this ); } );
			ReportPanel.UpdateUnsavedIndicator();
		});
	},

	CheckParent: function( elInput )
	{
		var strParent = $J( elInput ).attr( 'data-parent' );
		var bAnyChildChecked = $J( '.outcomeChild[data-parent="' + strParent + '"]:checked' ).length > 0;
		$J( '.outcomeParent[data-outcome="' + strParent + '"]' ).prop( 'checked', bAnyChildChecked );
	},

	// elBtn is the panel's save button or its copy in the assistant
	SaveReport: function( elBtn, unReportTemplateID )
	{
		var $Form = $J( '#reportTemplate_' + unReportTemplateID + ' .reportTrainingForm' );
		var $SaveBtn = $Form.find( '#reportSaveBtn' ).add( elBtn );
		var $SaveStatus = $Form.find( '#reportSaveStatus' );

		$SaveStatus.text( 'Saving…' );
		$SaveBtn.prop( 'disabled', true );

		ReportPanel.PostReport( $Form ).done( function() {
			location.reload();
		}).fail( function() {
			$SaveStatus.text( 'Error submitting report' );
			$SaveBtn.prop( 'disabled', false );
			if ( !$J.contains( $Form[0], elBtn ) )
				ShowAlertDialog( 'Save Report', 'Error submitting report' );
		});
	},

	// what saving $Form would send, including its steps that are open in the step popover right now
	GetReportState: function( $Form )
	{
		var $Steps = $Form.find( 'li.reportStep' );
		if ( $Form.closest( '.renderedReport' ).is( '#reportTemplate_' + $J( '#reportSelector' ).val() ) )
			$Steps = $Steps.add( '#reportAnchorPopover li.reportStep' );

		// custom outcome text is saved like a normal outcome
		var mapSelectionsByStep = {};
		$Steps.find( '.reportOutcome:checked, .reportOutcomeCustom' ).each( function() {
			var strStep = String( $J( this ).attr( 'data-step' ) || '' );
			var strValue = String( $J( this ).val() || '' );
			if ( $J( this ).is( '.reportOutcomeCustom' ) )
				strValue = strValue.trim();
			if ( !strStep || !strValue )
				return;
			if ( !mapSelectionsByStep[ strStep ] )
				mapSelectionsByStep[ strStep ] = { outcomes: [] };
			mapSelectionsByStep[ strStep ].outcomes.push( strValue );
		});

		// each step with an outcome selected also records its description's %description_token if provided
		$Steps.each( function() {
			var step = mapSelectionsByStep[ String( this.value ) ];
			var strToken = $J( this ).attr( 'data-description-token' ) || '';
			if ( step && strToken )
				step.description_token = strToken;
		});

		// custom fields can be an input or select
		var rgCustomFields = $Form.closest( '.renderedReport' ).find( '.customFields input[type="text"], .customFields select' ).map( function() {
			var field = {};
			field[ this.name ] = this.value;
			return field;
		}).get();

		// only for outcomes still ticked; always sent, so removing the last one clears them
		var mapTargetsByStep = {};
		$Steps.each( function() {
			var $Step = $J( this );
			var rgTargets = ( $Step.data( 'targets' ) || [] ).filter( function( target ) {
				return $Step.find( '.reportOutcome:checked' ).filter( function() { return this.value === target.outcome; } ).length > 0;
			});
			if ( rgTargets.length )
				mapTargetsByStep[ this.value ] = rgTargets;
		});

		return {
			outcomes: mapSelectionsByStep,
			custom_fields: rgCustomFields,
			outcome_targets: mapTargetsByStep,
			attachments: $Form.find( 'ul.attached_file_list' ).children().map( function() { return $J( this ).data( 'file' ); } ).get()
		};
	},

	// GetReportState as a string to compare against the last save, with attachments by name
	GetReportStateKey: function( $Form )
	{
		var state = ReportPanel.GetReportState( $Form );
		state.attachments = state.attachments.map( function( file ) { return file && file.name; } );
		return JSON.stringify( state );
	},

	// a dot on the side button and a notice in the panel header while any report differs from what was last saved. The
	// differences are kept for the session, like the reply's draft, so a reload doesn't lose them.
	UpdateUnsavedIndicator: function()
	{
		var bUnsaved = false;
		$J( '.reportTrainingForm' ).each( function() {
			var strState = ReportPanel.GetReportStateKey( $J( this ) );
			if ( $J( this ).data( 'savedState' ) !== strState )
			{
				sessionStorage.setItem( ReportPanel.GetDraftKey( $J( this ) ), strState );
				bUnsaved = true;
			}
			else
			{
				sessionStorage.removeItem( ReportPanel.GetDraftKey( $J( this ) ) );
			}
		});
		$J( '#reportPanel' ).toggleClass( 'reportUnsaved', bUnsaved );
		$J( '#openReportBtn' ).toggleClass( 'reportUnsaved', bUnsaved ).attr( 'title', bUnsaved ? 'This report has unsaved changes' : null );
	},

	GetDraftKey: function( $Form )
	{
		return 'strReportDraft_' + ReportPanel.strReferenceCode + '_' + $Form.find( '#report_template_id' ).val();
	},

	// puts back the unsaved changes UpdateUnsavedIndicator kept for $Form. Attachments can't be kept.
	RestoreDraft: function( $Form )
	{
		var state = JSON.parse( sessionStorage.getItem( ReportPanel.GetDraftKey( $Form ) ) || 'null' );
		if ( !state )
			return;

		$Form.find( 'li.reportStep' ).each( function() {
			var rgValues = state.outcomes[ this.value ];
			if ( rgValues && !Array.isArray( rgValues ) )
				rgValues = rgValues.outcomes; // in the new outcome format the outcome array is in an outcomes object

			rgValues = Array.isArray( rgValues ) ? rgValues.slice() : [];
			$J( this ).find( '.reportOutcome' ).each( function() {
				var iValue = rgValues.indexOf( this.value );
				this.checked = iValue >= 0;
				if ( iValue >= 0 )
					rgValues.splice( iValue, 1 );
			});

			// anything that isn't one of the step's outcomes was its note, the same way the server renders a saved report
			$J( this ).find( '.reportOutcomeCustom' ).val( rgValues.join( ' ' ) ).trigger( 'input' );
			$J( this ).data( 'targets', state.outcome_targets[ this.value ] || [] );
		});

		var $Fields = $Form.closest( '.renderedReport' ).find( '.customFields input[type="text"], .customFields select' );
		state.custom_fields.forEach( function( field ) {
			$J.each( field, function( strName, strValue ) {
				$Fields.filter( function() { return this.name === strName; } ).val( strValue );
			});
		});
	},

	// saves the report in $Form as it stands; resolves once the server has it
	PostReport: function( $Form )
	{
		ReportPanel.CloseAnchorPopover();
		var state = ReportPanel.GetReportState( $Form );

		var formData = new FormData();
		formData.append( 'outcomes', JSON.stringify( state.outcomes ) );
		formData.append( 'reference_code', ReportPanel.strReferenceCode );
		formData.append( 'report_template_id', $Form.find( '#report_template_id' ).val() );
		state.custom_fields.forEach( function( field ) { formData.append( 'custom_fields[]', JSON.stringify( field ) ); } );
		formData.append( 'outcome_targets', JSON.stringify( state.outcome_targets ) );
		state.attachments.forEach( function( file ) { formData.append( 'attachments[]', file ); } );

		return $J.ajax({
			url: 'https://help.steampowered.com/ticketmaster/AjaxSaveReport/',
			type: 'POST',
			data: formData,
			processData: false,
			contentType: false,
			dataType: 'json'
		})
		.then( function( result )
		{
			if ( result.success != 1 )
				return $J.Deferred().reject();

			// what was just saved is the new baseline, which also drops the kept draft
			$Form.data( 'savedState', ReportPanel.GetReportStateKey( $Form ) );
			ReportPanel.UpdateUnsavedIndicator();
		});
	},

	SubmitCustomFieldUpdate: function( elBtn )
	{
		var $DialogContents = $J( '<div style="padding-bottom:10px"><span style="color: orange">Warning:</span> Only use this option if results were already sent to the partner and <b>only</b> a custom field change has been made since.<br><br>' +
			'The currently saved report will be submitted to the partner site without updating the ticketmaster ticket and without sending the partner an email.<br>' +
			'<b>Note:</b> To make the edit live immediately you will also need to manually publish the pending results on the partner site.</div>' );

		ShowConfirmDialog( 'Submit Update To Partner Site', $DialogContents, 'Submit Update To Partner Site' ).done( function() {
			ReportPanel.SubmitTestResultsToPartner( elBtn, true );
		});
	},

	SubmitTestResultsToPartner: function( elBtn, bSkipNotifyingPartner )
	{
		var $Form = $J( elBtn ).closest( '.reportTrainingForm' );
		var $SubmitBtns = $Form.find( '#reportSubmitToPartnerBtn, #reportSubmitFieldsToPartnerBtn' );
		var $SubmitStatus = $Form.find( '#reportSubmitStatus' );

		$SubmitBtns.prop( 'disabled', true );
		$SubmitStatus.text( 'Submitting…' );

		$J.ajax({
			type: 'POST',
			url: 'https://help.steampowered.com/ticketmaster/AjaxSubmitTestResultsToPartner/',
			data: {
				reference_code: ReportPanel.strReferenceCode,
				report_template_id: $Form.find( '#report_template_id' ).val(),
				skip_notifying_partner: bSkipNotifyingPartner ? 1 : 0
			}
		})
		.fail( function( xhr )
		{
			$SubmitBtns.prop( 'disabled', false );
			$SubmitStatus.text( 'Failed submitting report: ' + ( xhr?.statusText || 'Unknown error' ) );
		})
		.done( function()
		{
			$SubmitBtns.prop( 'disabled', false );
			$SubmitStatus.text( 'Submitted' );
		});
	},

	// puts the #tags from every checked outcome and custom note into the reply
	FillResponse: function( elBtn )
	{
		$J( '#reply_text' ).data( 'textautocomplete' ).InsertHTMLAndFocus( ReportPanel.GetResponseHTML( $J( elBtn ).closest( '.reportTrainingForm' ) ) );
	},

	// the canned responses for the outcomes ticked in $Form, one per #tag, with the recorded items filled into their ⭈…⭊
	// sections. In English for the agent to read, or in the ticket's language where a quick text has one.
	GetResponses: function( $Form, bTicketLanguage )
	{
		var regexHashtag = new RegExp( "(?:^| )#[\\w\\-]+(?= |$)", 'g' );
		var mapTargetsByTag = new Map();
		$Form.find( 'input:checked, textarea' ).each( function() {
			var strValue = $J( this ).val();
			if ( typeof strValue !== 'string' )
				return;

			var rgMatches = strValue.match( regexHashtag );
			if ( !rgMatches )
				return;

			var rgStepTargets = $J( this ).filter( '.reportOutcome' ).closest( 'li.reportStep' ).data( 'targets' ) || [];
			rgMatches.forEach( function( strTag ) {
				var rgTargets = mapTargetsByTag.get( strTag.trim() ) || [];
				rgStepTargets.forEach( function( target ) {
					if ( target.outcome === strValue && !rgTargets.some( function( other ) { return ReportPanel.BSameTarget( target, other ); } ) )
						rgTargets.push( target );
				});
				mapTargetsByTag.set( strTag.trim(), rgTargets );
			});
		});

		var autocomplete = $J( '#reply_text' ).data( 'textautocomplete' );
		return Array.from( mapTargetsByTag, function( entry ) {
			var strResponse = ( !bTicketLanguage && ReportPanel.mapEnglishPlaceholders[ entry[0] ] ) || autocomplete.ReplacePlaceholders( entry[0] );
			if ( !entry[1].length )
				return strResponse;

			var strTargets = entry[1].map( ReportPanel.FormatTargetForReply ).join( '<br>' );
			return strResponse.replace( /⭈[^⭊]*⭊/u, function() { return strTargets; } );
		});
	},

	// the responses in English, for Fill Response and the Pass/Fail dialog. TEMPORARY for Fill Response, which sends them
	// as they are whatever the ticket's language.
	GetResponseHTML: function( $Form )
	{
		ReportPanel.CloseAnchorPopover();
		return ReportPanel.MarkOptionalText( ReportPanel.GetResponses( $Form, false ).join( '<br><br><hr><br>' ) );
	},

	// highlight >>>optional text<<< (escaped in the quick texts' HTML), with controls to keep or remove it. The markers
	// stay until the agent picks, so a reply can't go out undecided. The controls are drawn by CSS, so no text of theirs
	// gets sent.
	MarkOptionalText: function( strHTML )
	{
		return strHTML.replace( /&gt;&gt;&gt;[\s\S]*?&lt;&lt;&lt;/g, function( strOptional ) {
			return '<span class="reportOptionalText">' + strOptional +
				'<span class="reportOptionalControls" contenteditable="false">' +
					'<span class="reportOptionalKeep" title="Keep this text"></span>' +
					'<span class="reportOptionalRemove" title="Remove this text"></span>' +
				'</span></span>';
		});
	},

	OnOptionalTextControl: function( elControl )
	{
		var $Optional = $J( elControl ).closest( '.reportOptionalText' );
		if ( $J( elControl ).hasClass( 'reportOptionalKeep' ) )
		{
			$Optional.find( '.reportOptionalControls' ).remove();
			$Optional.replaceWith( $Optional.html().replace( /^\s*&gt;&gt;&gt;\s*|\s*&lt;&lt;&lt;\s*$/g, '' ) );
			return;
		}

		// the line breaks either side merge into the larger of the two, so removing a line or a whole paragraph leaves no
		// blank lines behind. None are kept at the start or end of the text.
		var fnBreaks = function( node, strSibling ) {
			var rgBreaks = [];
			for ( ; node; node = node[ strSibling ] )
			{
				if ( node.nodeName === 'BR' )
					rgBreaks.push( node );
				else if ( node.nodeType !== Node.TEXT_NODE || node.textContent.trim() )
					return { rgBreaks: rgBreaks, bContent: true };
			}
			return { rgBreaks: rgBreaks, bContent: false };
		};
		var before = fnBreaks( $Optional[0].previousSibling, 'previousSibling' );
		var after = fnBreaks( $Optional[0].nextSibling, 'nextSibling' );
		$Optional.remove();

		var nKeep = before.bContent && after.bContent ? Math.max( before.rgBreaks.length, after.rgBreaks.length ) : 0;
		var rgBreaks = after.rgBreaks.concat( before.rgBreaks );
		$J( rgBreaks.slice( 0, rgBreaks.length - nKeep ) ).remove();
	},

	// the canned responses in $Form whose translation has the same optional sections, each with a pattern for its English
	// as it reads in the editor, ignoring whitespace as the editor and keep/remove both change it, and its translation with
	// the sections marked. Each optional section is a group in the pattern that only matches if the agent kept it.
	GetTranslations: function( $Form )
	{
		var rgTranslated = ReportPanel.GetResponses( $Form, true );
		var rgTranslations = [];
		ReportPanel.GetResponses( $Form, false ).forEach( function( strEnglish, iResponse ) {
			var rgEnglishParts = ReportPanel.GetTextWithoutWhitespace( $J( '<div/>' ).html( strEnglish )[0] ).strText.split( /(>>>[\s\S]*?<<<)/ );
			var strTranslatedHTML = ReportPanel.MarkOptionalText( rgTranslated[ iResponse ] );
			if ( rgTranslated[ iResponse ] === strEnglish || $J( '<div/>' ).html( strTranslatedHTML ).find( '.reportOptionalText' ).length !== ( rgEnglishParts.length - 1 ) / 2 )
				return;

			// a section still has its markers while the agent decides, and counts as kept for showing what's translated
			var strPattern = rgEnglishParts.map( function( strPart, iPart ) {
				return iPart % 2 ? '((?:>>>)?' + RegExp.escape( strPart.slice( 3, -3 ) ) + '(?:<<<)?)?' : RegExp.escape( strPart );
			}).join( '' );
			rgTranslations.push( { regex: new RegExp( strPattern, 'g' ), strTranslatedHTML: strTranslatedHTML } );
		});
		return rgTranslations;
	},

	// where the editor el still holds each of rgTranslations as filled, as a range, with the translation's BBCode keeping
	// the optional sections the agent kept. A response the agent edited isn't found, so it stays as they wrote it.
	FindTranslated: function( rgTranslations, el )
	{
		var text = ReportPanel.GetTextWithoutWhitespace( el );
		var rgFound = [];
		rgTranslations.forEach( function( translation ) {
			translation.regex.lastIndex = 0;
			var match;
			while ( ( match = translation.regex.exec( text.strText ) ) )
			{
				var nEnd = match.index + match[0].length;
				if ( !match[0] )
				{
					translation.regex.lastIndex++;
					continue;
				}
				if ( rgFound.some( function( found ) { return match.index < found.nEnd && found.nStart < nEnd; } ) )
					continue;

				var $Translated = $J( '<div/>' ).html( translation.strTranslatedHTML );
				$Translated.find( '.reportOptionalText' ).each( function( iSection ) {
					ReportPanel.OnOptionalTextControl( $J( this ).find( match[ iSection + 1 ] !== undefined ? '.reportOptionalKeep' : '.reportOptionalRemove' )[0] );
				});
				rgFound.push( { nStart: match.index, nEnd: nEnd, range: text.GetRange( match.index, nEnd ), strBBCode: ConvertEditableContentToBBCode( $Translated[0] ).trim() } );
				break;
			}
		});
		return rgFound;
	},

	FormatTargetForReply: function( target )
	{
		var fnEscape = function( str ) { return $J( '<div>' ).text( str ).html(); };
		var strLabel;
		if ( target.quote )
		{
			var $Text = $J( '[data-report-text]' ).filter( function() { return this.dataset.reportText === target.item; } ).first();
			var $Block = $Text.closest( '.storepagereview_localized' );
			strLabel = ( $Block.length ? $Block : $Text ).prevAll( '.storepagereview_subheader' ).first().text();
			return '"' + fnEscape( target.quote ) + '"' + ( strLabel ? ' (' + fnEscape( strLabel ) + ')' : '' );
		}

		if ( target.name )
			return fnEscape( target.name );

		// an image whose language isn't shown takes the label from the version that is
		strLabel = $J( '[data-report-item]' ).filter( function() { return this.dataset.reportItem === target.item || this.dataset.reportAnchor === target.anchor; } ).attr( 'data-report-label' );
		return ( strLabel ? fnEscape( strLabel ) + ': ' : '' ) + fnEscape( ReportPanel.strAssetBaseURL + target.item );
	}
};


