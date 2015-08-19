(function(){
	angular
	.module("app")
	.run(routesInit);

	routesInit.$inject = ["$rootScope","commonData"];

	function routesInit($rootScope,commonData){
		$rootScope.$on('$routeChangeStart', function (event, next) {
			if (next) commonData.mobileMenuActive = false;
		});
	}
})();