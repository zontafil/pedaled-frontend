(function(){
	angular
		.module("app")
		.controller("Shipping",Shipping);

		Shipping.$inject = [
			"$scope",
			"commonData",
			"config",
			"cartService",
			"security",
			"$location",
			"analytics"
		];

		function Shipping($scope,commonData,config,cartService,security,$location,analytics){
			analytics.logPageLoad($scope, $location.absUrl(), $location.Path());

			$scope.cartService = cartService;
			$scope.formSubmit = formSubmit;
			$scope.countryCodes = commonData.countryCodes;
			$scope.defaultShipping = false;
			$scope.loading = false;

			//methods
			$scope.isAuthenticated = security.isAuthenticated;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState({bypassCache:true})
				.then(function(){
					if (!cartService.items.length) window.location.href = "/#!/checkout/cart";
					if (cartService.shipping_address=="use_billing") cartService.shipping_address = angular.copy(cartService.billing_address);
					else $scope.shipping_address = (cartService.shipping_address=="default") ? angular.copy(cartService.default_shipping_address): cartService.shipping_address;
				})
			}

			function formSubmit(defaultShipping){

				$scope.loading = true;

				if (defaultShipping) cartService.shipping_address = "default";

				if (cartService.shipping_methods.length) cartService.shipping_method = cartService.shipping_methods[0].id;

				cartService.saveShippingAddress()
				.then(cartService.saveShippingMethod)
				.then(function(){
					window.location.href = "#!/checkout/payment";
				})
				.catch(function(err){
					if (err.length) err = err[0];

					$scope.validationError = err;

					$scope.loading = false;
				})
			}

		}
})();