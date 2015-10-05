(function(){
	angular
		.module("app")
		.controller("Billing",Billing);

		Billing.$inject = [
			"$scope",
			"commonData",
			"config",
			"cartService",
			"$routeParams",
			"security"
		];

		function Billing($scope,commonData,config,cartService,$routeParams, security){

			$scope.cartService = cartService;
			$scope.formSubmit = formSubmit;
			$scope.countryCodes = commonData.countryCodes;
			$scope.register = false;
			$scope.useBillingForShipping = false;

			//methods
			$scope.isAuthenticated = security.isAuthenticated;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState()
				.then(function(state){
					if (state.shipping_address=="use_billing") $scope.useBillingForShipping = true;
				})

				if ($routeParams.param=="register") $scope.register = true;
			}

			function formSubmit(){

				if ($scope.useBillingForShipping) {
					cartService.shipping_address = "use_billing";
					cartService.shipping_method = (cartService.shipping_methods.length) ? cartService.shipping_methods[0].id : null;
				}
				else cartService.shipping_address = {};

				cartService.saveShippingAddress()
				.then(cartService.saveShippingMethod)
				.then(function(){
					// debugger
					return cartService.saveBillingAddress($scope.register);
				})
				.then(function(){
					// debugger
					if ($scope.useBillingForShipping) window.location.href = "#!/checkout/payment";
					else window.location.href = "#!/checkout/shipping";
				})
			}


		}
})();