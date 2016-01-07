(function(){
	angular
		.module('app')
		.controller('Account',Account);

		Account.$inject = ['$scope',"commonData", "cartService", "utils"];

		function Account($scope,commonData,cartService,utils){
			commonData.header.shrinked = true;
			commonData.header.filterBarVisible = false;
			commonData.header.breadcrumb = [];
			cartService.getOrderHistory().then(function(orderHistory){
				$scope.orderHistory = orderHistory;
				getCurrencySymbol();
			})
			.catch(function(error){
				console.warn(error);
			});
		

			function getCurrencySymbol() {

				cartService.fetchStores().then(function(stores){
					var storesIndex = utils.indexBy(stores,"currency");
					$scope.orderHistory.forEach(function(singleOrderH){
						singleOrderH.symbol = storesIndex[singleOrderH.order_currency_code].symbol;
					})
				})
				.catch(function(error){
					console.warn(error);
				});

			}

		}

})();