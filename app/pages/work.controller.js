(function(){
	angular
		.module('app')
		.controller('Work',Work);

		Work.$inject = ['$scope',"commonData"];

		function Work($scope,commonData){
			commonData.breadcrumb = [];	
			commonData.header.shrinked = true;
		}
})();