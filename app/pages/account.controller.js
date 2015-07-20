(function(){
	angular
		.module('app')
		.controller('Account',Account);

		Account.$inject = ['$scope',"commonData"];

		function Account($scope,commonData){
			commonData.header.shrinked = true;
			commonData.header.filterBarVisible = false;
			commonData.header.breadcrumb = [];	
		}
})();