(function(){
	angular
		.module("app")
		.controller("Shipping",Shipping);

		Shipping.$inject = [
			"$scope",
			"commonData",
			"config",
			"cartService"
		];

		function Shipping($scope,commonData,config,cartService){

			$scope.cartService = cartService;
			$scope.formSubmit = formSubmit;
			$scope.countryCodes = commonData.countryCodes;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState();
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