(function(){
	angular
		.module('app')
		.controller('Account',Account);

		Account.$inject = ['$scope',"commonData", "cartService"];

		function Account($scope,commonData,cartService){
			commonData.header.shrinked = true;
			commonData.header.filterBarVisible = false;
			commonData.header.breadcrumb = [];
			cartService.getOrderHistory().then(function(orderHistory){
				$scope.orderHistory = orderHistory;
			})
			.catch(function(error){
				console.warn(error);
			});
		}

})();