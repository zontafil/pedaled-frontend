(function(){
	angular
	.module("app")
	.run(routesInit);

	routesInit.$inject = ["$rootScope","commonData","$anchorScroll"];

	function routesInit($rootScope,commonData,$anchorScroll){
		$rootScope.$on('$routeChangeStart', function (event, next) {
			if (next) {
				commonData.mobileMenuActive = false;
				$anchorScroll();
			}
		});
	}
})();