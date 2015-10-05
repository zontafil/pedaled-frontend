(function(){
	angular
		.module("app")
		.controller("Shipping",Shipping);

		Shipping.$inject = [
			"$scope",
			"commonData",
			"config",
			"cartService",
			"security"
		];

		function Shipping($scope,commonData,config,cartService,security){

			$scope.cartService = cartService;
			$scope.formSubmit = formSubmit;
			$scope.countryCodes = commonData.countryCodes;

			//methods
			$scope.isAuthenticated = security.isAuthenticated;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState({bypassCache:true})
				.then(function(){
					if (cartService.shipping_address=="use_billing") cartService.shipping_address = {};
				})
			}

			function formSubmit(){

				if (cartService.shipping_methods.length) cartService.shipping_method = cartService.shipping_methods[0].id;
				
				cartService.saveShippingAddress()
				.then(cartService.saveShippingMethod)
				.then(function(){
					window.location.href = "#!/checkout/payment";
				})
			}

		}
})();