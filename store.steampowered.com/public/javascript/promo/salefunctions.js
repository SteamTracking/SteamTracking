
function fnRenderHeroCapsule( oItem )
{
	let rgItemData = null;
	let purchaseAction = null;
	let itemID = null;
	let url = null
	let appids = null;
	if ( oItem.appid )
	{
		rgItemData = GStoreItemData.rgAppData[ oItem.appid ];
		purchaseAction = 'addToCart( %subid% )'.replace( '%subid%', rgItemData.pricing_subid );
		itemID = oItem.appid;
		url = GStoreItemData.GetAppURL( itemID, 'sale_hero' );
		appids = itemID;
	}
	else if ( oItem.bundleid )
	{
		rgItemData = GStoreItemData.rgBundleData[ oItem.bundleid ];
		purchaseAction = 'addBundleToCart( %bundleid% )'.replace( '%bundleid%', oItem.bundleid );
		itemID = oItem.bundleid;
		url = GStoreItemData.GetBundleURL(  itemID, 'sale_hero' );
		if ( rgItemData.appids )
			appids = rgItemData.appids.join( "," );
	}
	else if ( oItem.packageid )
	{
		rgItemData = GStoreItemData.rgPackageData[ oItem.packageid ];
		purchaseAction = 'addToCart( %subid% )'.replace( '%subid%', oItem.packageid );
		itemID = oItem.packageid;
		url = GStoreItemData.GetPackageURL(  itemID, 'sale_hero' );
		if ( rgItemData.appids )
			appids = rgItemData.appids.join( "," );
	}

	if ( !rgItemData )
		return;

	var $Cap = $J( '<div/>', {'class': 'hero_capsule', 'data-ds-appid': appids, 'data-panel': '{"clickOnActivate":"firstChild","onOptionsActionDescription":"Add to Cart","onOptionsButton":"%onOptionsButton%","flow-children":"column"}'.replace( '%onOptionsButton%', purchaseAction ) } );
	$Cap.append( $J('<a/>', {'class': 'hero_click_overlay', 'href': url, 'aria-label': rgItemData.name } ) );
	$Cap.append( $J('<img/>', {'class': 'hero_capsule_img', 'alt': rgItemData.name, src: 'https://store.fastly.steamstatic.com/public/images/v6/home/hero_placeholder_374x448.gif', 'data-image-url': rgItemData[ 'hero_capsule' ] ?? rgItemData[ 'main_capsule' ], 'data-image2x-url': rgItemData[ 'hero_capsule_2x' ] ?? '' } ) );

	if ( rgItemData.has_live_broadcast )
	{
		$J('<div/>', {'class': 'broadcast_live_stream_icon', 'style': 'z-index:unset' } ).append( 'Live')
	}

	let ScreenshotsCtn = $J( '<div/>', {'class': 'capsule_hover_screenshots' } );
	let VideoCtn = $J( '<div/>', {'class': 'hover_video_container hero_screenshot_load', 'data-background': 'url(' + rgItemData.main_capsule + ')' } );

	if ( rgItemData.microtrailer && !GDynamicStore.s_preferences.disable_microtrailers )
	{
		var Video = $J( '<video/>', {'class': 'hero_video', 'loop': true, 'preload': 'none', 'playsinline': true } ).prop("muted", true ).append( $J( '<source/>', { 'src': rgItemData.microtrailer, 'type': 'video/webm' } ) );
		VideoCtn.append( Video );
	}
	else if ( rgItemData.screenshots )
	{
		for ( let i = 0; i < rgItemData.screenshots.length && i < 4; i++ )
		{
			const screenshot = $J( '<div/>', { 'class': 'screenshot hero_screenshot_load', 'data-background': 'url(' + GetScreenshotURL( rgItemData.screenshots[i].appid, rgItemData.screenshots[i].filename, '.600x338' ) + ')' } );
			ScreenshotsCtn.append( screenshot )
		}
	}

	ScreenshotsCtn.append( VideoCtn );
	$Cap.append( ScreenshotsCtn );

	var HeroData = $J( '<div/>', {'class': 'hero_data' } );
	var HeroContent = $J( '<div/>', {'class': 'hero_data_content' } )
	HeroContent.append( $J( '<div/>', {'class': 'hero_name' } ).html( rgItemData.name ) );

	if ( rgItemData.review_summary )
	{
		var pref = ( !GDynamicStore.s_preferences['review_score_preference'] ? 0 : GDynamicStore.s_preferences['review_score_preference'] );
		var reviewSummary = pref !== 1 ? rgItemData.review_summary_filtered : rgItemData.review_summary;
		var $elReviewData = $J('<div>', {'class': 'hero_stat', "data-tooltip-html": reviewSummary['sReviewScoreTooltip'] } );
		$elReviewData.append( $J('<span>', {'class': 'game_review_summary ' + reviewSummary['sReviewSummaryClass']}).text(reviewSummary['reviewSummaryDesc']) );
		if ( reviewSummary['reviewScore'] > 0 )
		{
			$elReviewData.append( $J('<span>').html('&nbsp;(' + v_numberformat( reviewSummary['cReviews'] ) + ')') );
		}
		if ( rgItemData['review_anomaly'] )
		{
			$elReviewData.append( $J( '<span class="review_anomaly_icon">&nbsp;*</span>' ) );
		}

		HeroContent.append( $elReviewData );
	}

	if( rgItemData.tags )
	{
		var $elTagContainer = $J('<div>',{'class': 'hero_tags_ctn'});
		for( var i=0; i < rgItemData.tags.length; i++)
		{
			$elTagContainer.append($J('<div>', {'class': 'hero_tag'}).text( rgItemData.tags[i] ));
		}
		HeroContent.append($elTagContainer);
	}
	HeroData.append( HeroContent );

	var AddToCartCtn = $J( '<div/>', {'class': 'hero_add_to_cart' } );
	AddToCartCtn.append( $J( '<button/>', {'class': 'btn_green_steamui btn_medium', } ).click( function( e ){ eval( purchaseAction ); } ).append( $J( '<span/>' ).text( 'Add to Cart' )  ) );
	HeroData.append( AddToCartCtn );

	$Cap.append( HeroData );

	$Cap.append( $J( rgItemData.discount_block ).addClass( 'discount_block_inline hero_discount' ) );

	return $Cap;
}

function HomeSaleFilterHeroes( $Parent, rgHeroItems )
{
	if ( !rgHeroItems.length )
		return;

	var Settings = { games_already_in_library: false, localized: true, only_current_platform: true, enforce_minimum: true };

	var $HeroItemCtn = $Parent.find('.carousel_items' );

	
	let rgHeros = GHomepage.FilterItemsForDisplay( rgHeroItems, 'home', 3, 42, Settings );
	let rgPrioritizedHeros = SortItemListByPriorityList( rgHeros, 'tier1' );

	
	GDynamicStore.MarkItemsAsDisplayed( rgPrioritizedHeros.slice( 0, 3 ) );

	// generate carousel based on sorted and filtered hero capsules
	GHomepage.FillPagedCapsuleCarousel( rgPrioritizedHeros, $Parent.find('.carousel_container'), function( oItem, strFeature, rgOptions ) { return fnRenderHeroCapsule( oItem ); }, 'sale-hero', 3 );

	$HeroItemCtn.find('.hero_capsule:not(.hidden)').children('a').each( function() {
		ModifyLinkSNR( $J(this), function( snr ) { return GStoreItemData.rgNavParams['sale_heroes_priority'] } );
	});

	$J('.hero_capsule').on( 'mouseenter vgp_onfocus', function() {
		if ( window.UseTouchFriendlyMode() && !window.UseGamepadScreenMode() )
			return;

		$J(this).addClass( 'hover_active' );
		$J(this).find('.hero_screenshot_load').each( function() { $J(this).css( 'backgroundImage', $J(this).data('background') ); } );
	} );

	$J('.hero_capsule:not(.valveindex)').on( 'mouseenter vgp_onfocus', function() {
		if ( window.UseTouchFriendlyMode() && !window.UseGamepadScreenMode() )
			return;

		if ( $J(this).find('video.hero_video').length )
			$J(this).find('video.hero_video')[0].play();
	} );

	$J('.hero_capsule:not(.valveindex)').on( 'mouseleave vgp_onblur', function() {
		if ( window.UseTouchFriendlyMode() && !window.UseGamepadScreenMode() )
			return;

		$J(this).removeClass( 'hover_active' );
		if ( $J(this).find('video.hero_video').length )
			$J(this).find('video.hero_video')[0].pause();
	} );

	$Parent.show();
	$Parent.css('minHeight', '' );
}

function HomeSaleSteamAwardWinners( $Parent, rgSteamAwardWinners, rgSteamAwardDefs )
{
	const rgSteamAwardWinnerFiltered = GHomepage.FilterItemsForDisplay( rgSteamAwardWinners, 'home', 0, 14, { localized: false, displayed_elsewhere: false, only_current_platform: false, virtual_reality: true } );
	GDynamicStore.MarkAppDisplayed( rgSteamAwardWinnerFiltered );

	
	const setFilteredAppIDs = new Set( rgSteamAwardWinnerFiltered.map( function ( item ) { return item.appid; } ) );

	const rgWinners = [];
	rgSteamAwardDefs.forEach( function ( def ) {
		if ( !def.winner_appid || !setFilteredAppIDs.has( def.winner_appid ) )
			return;

		let params = { 'class': 'winner_ctn' };
		const rgItemData = GStoreItemData.GetCapParams( 'sale_steamawards', def.winner_appid, null, null, params );
		if ( !rgItemData )
			return;

		rgWinners.push( { def: def, rgItemData: rgItemData, strHref: params['href'] } );
	} );

	if ( !rgWinners.length )
	{
		$Parent.hide();
		return;
	}

	const iGOTY = rgWinners.findIndex( function ( winner ) { return winner.def.internal_name === 'GOTY'; } );
	if ( iGOTY > 0 )
		rgWinners.unshift( rgWinners.splice( iGOTY, 1 )[0] );

	const $Carousel = $Parent.find( '.home_steamawards_carousel' );
	const $Row = $Carousel.find( '.home_steamawards_row' );
	// Slots snap, so the hover rise can't re-snap the row
	rgWinners.forEach( function ( winner ) { $Row.append( $J( '<div/>', { 'class': 'winner_slot' } ).append( HomeSaleSteamAwardWinnerCard( winner ) ) ); } );

	HomeSaleSteamAwardPaging( $Carousel );
}

function HomeSaleSteamAwardWinnerCard( winner )
{
	const def = winner.def;
	const rgItemData = winner.rgItemData;

	let purchaseAction = 'addToCart( %subid% )'.replace( '%subid%', rgItemData.pricing_subid );
	let $Cap = $J( '<div/>', {
		'class': 'winner_ctn',
		'data-category': def.internal_name,
		'style': '--winner-tile: url( \'https://cdn.fastly.steamstatic.com/store/promo/steamawards2026/tiles/' + def.internal_name + '.webp?v=1\' );',
		'data-panel': '{"clickOnActivate":"firstChild","onOptionsActionDescription":"Add to Cart","onOptionsButton":"%onOptionsButton%","flow-children":"column"}'.replace( '%onOptionsButton%', purchaseAction )
	} );
	$Cap.append( $J( '<a/>', { 'class': 'hero_click_overlay', 'href': winner.strHref, 'aria-label': def.localization.title + ': ' + rgItemData.name } ) );

	let $Category = $J( '<div/>', { 'class': 'winner_category' } );
	$Category.append( $J( '<div/>', { 'class': 'winner_category_art' } ) );
	$Category.append( $J( '<div/>', { 'class': 'winner_category_title' } ).text( def.localization.title ) );
	$Cap.append( $Category );

	$Cap.append( $J( '<div/>', { 'class': 'winner_capsule capsule_image_ctn' } ).append( $J( '<img/>', { 'class': 'sale_capsule_image', 'src': rgItemData.main_capsule, 'alt': '' } ) ) );

	let $Footer = $J( '<div/>', { 'class': 'winner_footer' } );
	$Footer.append( $J( rgItemData.discount_block ).addClass( 'discount_block_inline' ) );
	$Cap.append( $Footer );

	GStoreItemData.BindHoverEvents( $Cap, def.winner_appid );
	GHomepage.AddHoverEffectToCapsule( $Cap, rgItemData );

	return $Cap;
}

// Scroll-snap paging, so the last page is never half full
function HomeSaleSteamAwardPaging( $Carousel )
{
	const elRow = $Carousel.find( '.home_steamawards_row' )[0];
	const $Pills = $Carousel.find( '.carousel_thumbs' );
	const $Prev = $Carousel.find( '.arrow.left' );
	const $Next = $Carousel.find( '.arrow.right' );

	let nPages = 0;
	let iTimedPage = -1;

	const fnPageCount = function () {
		if ( !elRow.clientWidth )
			return 1;
		return Math.max( 1, Math.ceil( ( elRow.scrollWidth - 2 ) / elRow.clientWidth ) );
	};

	const fnCurrentPage = function () {
		const nScroll = Math.abs( elRow.scrollLeft );
		if ( nScroll >= elRow.scrollWidth - elRow.clientWidth - 2 )
			return nPages - 1;
		return Math.min( nPages - 1, Math.round( nScroll / elRow.clientWidth ) );
	};

	const fnGoToPage = function ( iPage ) {
		const nMax = elRow.scrollWidth - elRow.clientWidth;
		const nScroll = iPage >= nPages - 1 ? nMax : Math.min( nMax, iPage * elRow.clientWidth );
		const nDirection = window.getComputedStyle( elRow ).direction === 'rtl' ? -1 : 1;
		const bReduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		elRow.scrollTo( { left: nDirection * nScroll, behavior: bReduceMotion ? 'auto' : 'smooth' } );
	};

	const fnUpdate = function () {
		const nNewPages = fnPageCount();
		if ( nNewPages !== nPages )
		{
			nPages = nNewPages;
			$Pills.empty();
			for ( let i = 0; i < nPages; i++ )
				$Pills.append( $J( '<div/>' ).on( 'click', function () { fnGoToPage( i ); } ) );
		}

		const iPage = fnCurrentPage();
		$Pills.children().each( function ( i, el ) { $J( el ).toggleClass( 'focus', i === iPage ); } );
		$Carousel.toggleClass( 'single_page', nPages <= 1 );

		if ( iPage !== iTimedPage )
		{
			iTimedPage = iPage;
			autoAdvance.Restart();
		}
		autoAdvance.Sync();
	};

	const autoAdvance = HomeSaleSteamAwardAutoAdvance( $Carousel, function () { return nPages; }, function () { fnGoToPage( ( fnCurrentPage() + 1 ) % nPages ); } );

	$Prev.on( 'click', function () { fnGoToPage( ( fnCurrentPage() + nPages - 1 ) % nPages ); } );
	$Next.on( 'click', function () { fnGoToPage( ( fnCurrentPage() + 1 ) % nPages ); } );

	let bUpdateQueued = false;
	elRow.addEventListener( 'scroll', function () {
		if ( bUpdateQueued )
			return;
		bUpdateQueued = true;
		window.requestAnimationFrame( function () { bUpdateQueued = false; fnUpdate(); } );
	}, { passive: true } );
	$J( window ).on( 'resize', fnUpdate );

	fnUpdate();
}

// Mirrors autoadvanceprogressbar.tsx
function HomeSaleSteamAwardAutoAdvance( $Carousel, fnPageCount, fnAdvance )
{
	const k_nAutoAdvanceMsec = 10000;
	const k_strAutoAdvanceCookie = 'bTrailerCarouselAutoAdvance';

	const elCarousel = $Carousel[0];
	const $Checkbox = $Carousel.find( '.home_steamawards_autoadvance input' );

	const strCookie = V_GetCookie( k_strAutoAdvanceCookie );
	let bEnabled = !strCookie || strCookie.toLowerCase() === 'true';
	let bHovered = false;
	let bFocusWithin = false;
	let bOffscreen = false;

	let nElapsedMsec = 0;
	let rtLastFrame = 0;
	let bFrameQueued = false;

	const fnState = function () {
		const bAvailable = fnPageCount() > 1 && !$J( 'html' ).hasClass( 'GamepadMode' ) && window.matchMedia( '(min-width: 911px)' ).matches;
		if ( !bAvailable || !bEnabled )
			return 'off';
		if ( bHovered || bFocusWithin || bOffscreen || document.hidden )
			return 'paused';
		return 'running';
	};

	const fnSetRatio = function () {
		elCarousel.style.setProperty( '--auto-advance-ratio', Math.min( 100, nElapsedMsec / k_nAutoAdvanceMsec * 100 ) + '%' );
	};

	const fnFrame = function ( rtNow ) {
		bFrameQueued = false;
		if ( fnState() !== 'running' )
		{
			rtLastFrame = 0;
			return;
		}

		if ( rtLastFrame )
			nElapsedMsec += rtNow - rtLastFrame;
		rtLastFrame = rtNow;

		if ( nElapsedMsec >= k_nAutoAdvanceMsec )
		{
			nElapsedMsec = 0;
			fnAdvance();
		}
		fnSetRatio();

		bFrameQueued = true;
		window.requestAnimationFrame( fnFrame );
	};

	const Sync = function () {
		const strState = fnState();
		elCarousel.setAttribute( 'data-auto-advance', strState );
		if ( strState === 'running' && !bFrameQueued )
		{
			rtLastFrame = 0;
			bFrameQueued = true;
			window.requestAnimationFrame( fnFrame );
		}
	};

	const Restart = function () {
		nElapsedMsec = 0;
		fnSetRatio();
	};

	$Checkbox.prop( 'checked', bEnabled ).on( 'change', function () {
		bEnabled = this.checked;
		V_SetCookie( k_strAutoAdvanceCookie, String( bEnabled ), 365 * 10 );
		Restart();
		Sync();
	} );

	$Carousel.on( 'mouseenter', function () { bHovered = true; Sync(); } );
	$Carousel.on( 'mouseleave', function () { bHovered = false; Sync(); } );
	$Carousel.on( 'focusin', function () { bFocusWithin = true; Sync(); } );
	$Carousel.on( 'focusout', function ( e ) { bFocusWithin = elCarousel.contains( e.relatedTarget ); Sync(); } );
	document.addEventListener( 'visibilitychange', Sync );

	if ( window.IntersectionObserver )
	{
		new IntersectionObserver( function ( rgEntries ) {
			bOffscreen = !rgEntries[0].isIntersecting;
			Sync();
		}, { threshold: 0.5 } ).observe( elCarousel );
	}

	return { Sync: Sync, Restart: Restart };
}

