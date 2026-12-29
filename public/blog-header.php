<?php
// Top part of the blog pages (same as on the other pages of the site). Change the menu here too when it changes there.
if (!function_exists('blog_url')) { http_response_code(404); exit; }
?>
<!DOCTYPE html>
<html lang="en">

<head>
	<script>window.dataLayer=window.dataLayer||[];(function(){function c(){dataLayer.push(arguments)}var d={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'};c('consent','default',Object.assign({},d,{region:'AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH'.split(' ')}));c('consent','default',Object.assign({},d,{analytics_storage:'granted'}))})();</script>
	<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-M69LTMC6"></script>
	<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
	<!-- Meta -->
	<meta charset="utf-8">
	<meta http-equiv="X-UA-Compatible" content="IE=edge">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<!-- lets the links, images and scripts below work on /blog/<slug>/ too -->
	<base href="<?= e($basePath) ?>/">
	<meta name="description" content="<?= e($pageDescription) ?>">
	<meta name="keywords" content="<?= e($pageKeywords) ?>">
	<meta name="author" content="MMW Machine">
	<meta name="publisher" content="MMW Machine">
	<?php if (!empty($noIndex)): ?><meta name="robots" content="noindex, follow"><?php else: ?><link rel="canonical" href="<?= e($canonicalUrl) ?>"><?php endif; ?>

	<meta property="og:type" content="<?= e($ogType ?? 'website') ?>">
	<meta property="og:title" content="<?= e($pageTitle) ?>">
	<meta property="og:description" content="<?= e($pageDescription) ?>">
	<meta property="og:url" content="<?= e($canonicalUrl) ?>">
	<?php if (!empty($pageImage)): ?><meta property="og:image" content="<?= e($pageImage) ?>"><?php endif; ?>

	<!-- Page Title -->
    <title><?= e($pageTitle) ?></title>
	<!-- Favicon Icon -->
	<link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">
	<link rel="icon" type="image/png" sizes="192x192" href="img/favicon-192.png">
	<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
    <!-- Custom Fonts Css-->
	<link href="css/fonts.css?v=2" rel="stylesheet" media="screen">
	<!-- Bootstrap Css -->
	<link href="css/bootstrap.min.css" rel="stylesheet" media="screen">
	<!-- SlickNav Css -->
	<link href="css/slicknav.min.css" rel="stylesheet">
	<!-- Swiper Css -->
	<link rel="stylesheet" href="css/swiper-bundle.min.css">
	<!-- Font Awesome Icon Css-->
	<link href="css/all.min.css" rel="stylesheet" media="screen">
	<!-- Animated Css -->
	<link href="css/animate.css" rel="stylesheet">
    <!-- Magnific Popup Core Css File -->
	<link rel="stylesheet" href="css/magnific-popup.css">
	<!-- Mouse Cursor Css File -->
	<!-- Main Custom Css -->
	<link href="css/custom.css?v=20261231zzk" rel="stylesheet" media="screen">
	<link href="css/blog.css?v=1" rel="stylesheet" media="screen">
</head>
<body>



    <!-- Header Start -->
	<header class="main-header active-sticky-header">
		<div class="header-sticky">
			<nav class="navbar navbar-expand-lg">
				<div class="header-action-box">
                    <!-- Header Contact Info List Start -->
                    <div class="header-contact-info-list mobile-hide">
                        <!-- Header Contact Info Start -->
                        <div class="header-contact-info">
                            <div class="icon-box">
                                <img src="img/icon-phone-primary.svg" alt="Phone icon" title="Call Mohindra Mechanical Works">
                            </div>
                            <div class="header-contact-info-content">
                                <p>Need Help ?</p>
                                <span><a href="tel:+919988440777" title="Call Mohindra Mechanical Works">+91 99884 40777</a></span>
                            </div>
                        </div>
                        <!-- Header Contact Info End -->
                    </div>
                    <!-- Header Contact Info List End -->
                    
                    <!-- Logo Start -->
                    <a class="navbar-brand lam-brand" href="./" title="Mohindra Mechanical Works - Home">
                        <picture class="lam-logo-pic"><source media="(max-width: 767px)" srcset="img/logo-dark-web-240.webp"><img src="img/logo-white-web.png" alt="Mohindra Mechanical Works" title="Mohindra Mechanical Works" class="lam-logo"></picture><span class="lam-brand-text" aria-hidden="true"><b>Mohindra Mechanical Works</b><small>Solventless Lamination Machine</small></span>
                    </a>
                    <!-- Logo End -->
                    
                    <!-- Header Action Details Start -->
                    <div class="header-action-details lam-header-mail">
                        <div class="header-contact-info-list mobile-hide">
                            <div class="header-contact-info">
                                <div class="icon-box">
                                    <img src="img/icon-mail-primary.svg" alt="Email icon" title="Email Mohindra Mechanical Works">
                                </div>
                                <div class="header-contact-info-content">
                                    <p>Email Us</p>
                                    <span><a href="mailto:info@mohindraroto.com" title="Email Mohindra Mechanical Works">info@mohindraroto.com</a></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Header Action Details End -->
                </div>

                <!-- Main Menu Start -->
                <div class="main-menu">
                    <div class="collapse navbar-collapse">
                        <div class="nav-menu-wrapper">
                            <ul class="navbar-nav mr-auto" id="menu">
                                <li class="nav-item"><a class="nav-link" href="./" title="Mohindra Mechanical Works - Home">Home</a></li>
                                <li class="nav-item"><a class="nav-link" href="about/" title="About Mohindra Mechanical Works">About Us</a></li>
                                <li class="nav-item submenu"><a class="nav-link" href="products/" title="All Lamination Machines">Our Machines</a><ul class="lam-nav-list"><li class="nav-item"><a class="nav-link" href="solventless-lamination-machine/" title="Solventless Lamination Machine">Solventless Lamination Machine</a></li><li class="nav-item"><a class="nav-link" href="combi-lamination-machine-manufacturer/" title="Combi Lamination Machine">Combi Lamination Machine</a></li><li class="nav-item"><a class="nav-link" href="registered-lamination-machine-manufacturer/" title="Registered Lamination Machine">Registered Lamination Machine</a></li><li class="nav-item"><a class="nav-link" href="eco-solventless-lamination-machine/" title="ECO-Solventless Lamination Machine">ECO-Solventless Lamination Machine</a></li><li class="nav-item lam-nav-all"><a class="nav-link" href="products/" title="All Lamination Machines">View all machines &rarr;</a></li></ul></li>
                                <li class="nav-item"><a class="nav-link" href="<?= e(blogs_url()) ?>">Blog</a></li>
                                <li class="nav-item"><a class="nav-link" href="contact/" title="Contact Mohindra Mechanical Works">Contact Us</a></li>
                                <li class="nav-item lam-menu-search-item"><form class="lam-menu-search" action="products/" method="get" role="search"><input type="search" name="q" placeholder="Search machine..." aria-label="Search machine"><button type="submit" aria-label="Search"><i class="fa-solid fa-magnifying-glass"></i></button></form></li>
                            </ul>
                        </div>
                    </div>                
                    <div class="navbar-toggle"></div>
                </div>
                <!-- Main Menu End -->
			</nav>
			<div class="responsive-menu"></div>
		</div>
	</header>
	<!-- Header End -->
   
