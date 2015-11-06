(function(){
	angular
		.module("app")
		.controller("Review",Review);

		Review.$inject = [
			"$scope",
			"cartService",
			"commonData"
		];

		function Review($scope,cartService,commonData){

			$scope.cartService = cartService;
			$scope.sendOrder = sendOrder;
			$scope.creditCardTypes = cartService.creditCardTypes;
			$scope.sendError = "";
			$scope.shipping_address = null;
			$scope.loading = false;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState()
				.then(function(){
					if (!cartService.items.length) window.location.href = "/#!/checkout/cart";
					if (cartService.shipping_address=="use_billing") $scope.shipping_address = cartService.billing_address;
					else $scope.shipping_address = cartService.shipping_address;

					return cartService.populateCart();
				})
				.then(function(){
						$scope.items = cartService.items;
				})
			}

			function sendOrder(){
				$scope.loading = true;
				cartService.savePaymentMethod()	
				.then(cartService.sendOrder)
				.then(function(){
					window.location.href = "#!/checkout/complete";
				})
				.catch(function(err){
					console.log("dsafds")
					$scope.sendError = err;
					$scope.loading = false;
				})
			}

		}
})();