(function(){
	angular
		.module("app")
		.controller("Complete",Complete);

		Complete.$inject = [
			"commonData",
			"cartService",
			"$location",
			"analytics"
		];

		function Complete(commonData,cartService,$location,analytics){
			analytics.logPageLoad($scope, $location.absUrl(), $location.Path());
			
			commonData.header.shrinked = true;

			cartService.fetchState({bypassCache:true});
		}
})();