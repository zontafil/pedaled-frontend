(function(){
	angular
	.module("app")
	.run(routesInit);

	routesInit.$inject = ["$rootScope","commonData","$anchorScroll","HeaderService","$location","config"];

	function routesInit($rootScope,commonData,$anchorScroll,HeaderService,$location,config){

		$rootScope.$on('$routeChangeStart', function (event, next) {
			if (next) {
				$rootScope.indexPage = {
					title : "We make the garments, You decide how to Live and Ride with them | PEdAL ED"
				};

				$rootScope.ogMeta = {};
              	$rootScope.ogMeta.title = "We make the garments, You decide how to Live and Ride with them | PEdAL ED";
                $rootScope.ogMeta.description = "At PEdALED we create unique cycling clothing through innovative design, pioneering materials and sartorial experience.";
                $rootScope.ogMeta.image = config.baseUrl+"content/images/logo_01_2x.png";
                $rootScope.ogMeta.url = config.baseUrl+"#!"+$location.path();

				commonData.mobileMenuActive = false;
				HeaderService.toggleMenu();
				$anchorScroll();
				$rootScope.seoMeta = {}; // reset seo meta

				$rootScope.showBanner = false;

				// set cookie banner visible only in home page
				var bannerElement = angular.element(document.querySelector('#cookie-banner'));
				if(bannerElement[0]){
					if($location.path().length>1) {
						bannerElement[0].style.visibility = "hidden";
					}else{
						bannerElement[0].style.visibility = "visible";
					}
				}

				document.onkeydown = undefined;
			}
		});
	}
})();