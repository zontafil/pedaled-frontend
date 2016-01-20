(function(){
	angular
		.module('app')
		.controller('Work',Work);

		Work.$inject = ['$scope',"commonData","$location","analytics"];

		function Work($scope,commonData,$location,analytics){
			analytics.logPageLoad($scope, $location.absUrl(), $location.Path());
			commonData.header.breadcrumb = [];	
			commonData.header.filterBarVisible = false;
			commonData.header.shrinked = true;
		}
})();