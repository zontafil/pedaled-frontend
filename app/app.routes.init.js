(function(){
	angular
	.module("app")
	.run(routesInit);

	routesInit.$inject = ["$rootScope","commonData","$anchorScroll","HeaderService","$location"];

	function routesInit($rootScope,commonData,$anchorScroll,HeaderService,$location){

		$rootScope.$on('$routeChangeStart', function (event, next) {
			if (next) {
				$rootScope.indexPage = {
					title : "We make the garments, You decide how to Live and Ride with them | PEdAL ED"
				};
				commonData.mobileMenuActive = false;
				HeaderService.toggleMenu();
				$anchorScroll();
				$rootScope.ogMeta = {}; // reset og meta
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