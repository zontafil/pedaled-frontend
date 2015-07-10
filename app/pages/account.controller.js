(function(){
	angular
		.module('app')
		.controller('Account',Account);

		Account.$inject = ['$scope',"commonData"];

		function Account($scope,commonData){
			commonData.breadcrumb = [];	
		}
})();