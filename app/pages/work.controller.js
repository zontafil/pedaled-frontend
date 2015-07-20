(function(){
	angular
		.module('app')
		.controller('Work',Work);

		Work.$inject = ['$scope',"commonData"];

		function Work($scope,commonData){
			commonData.header.breadcrumb = [];	
			commonData.header.filterBarVisible = false;
			commonData.header.shrinked = true;
		}
})();