(function(){
	angular
		.module("app")
		.controller("Billing",Billing);

		Billing.$inject = [
			"$scope",
			"commonData",
			"config",
			"cartService",
			"$routeParams"
		];

		function Billing($scope,commonData,config,cartService,$routeParams){

			$scope.cartService = cartService;
			$scope.formSubmit = formSubmit;
			$scope.countryCodes = commonData.countryCodes;
			$scope.register = false;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState();

				if ($routeParams.param=="register") $scope.register = true;
			}

			function formSubmit(){

				// fix me. Let choose between use billing address and custom.
				// if (typeof cartService.shipping_address == "string") cartService.shipping_address = {};

				// cartService.saveShippingAddress()
				cartService.saveBillingAddress($scope.register)
				// .then(cartService.saveBillingAddress)
				.then(function(){
					window.location.href = "#!/checkout/shipping";
				})
			}


		}
})();