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
			"security",
			"$q"
		];

		function Billing($scope,commonData,config,cartService,$routeParams, security, $q){

			$scope.cartService = cartService;
			$scope.countryCodes = commonData.countryCodes;
			$scope.register = false;
			$scope.useBillingForShipping = false;
			$scope.defaultBilling = false;
			$scope.billing_address = null;	

			//methods
			$scope.isAuthenticated = security.isAuthenticated;
			$scope.formSubmit = formSubmit;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState()
				.then(function(state){
					if (!cartService.items.length) window.location.href = "/#!/checkout/cart";
					if (state.shipping_address=="use_billing") $scope.useBillingForShipping = true;
					$scope.billing_address = state.billing_address;
				})

				if ($routeParams.param=="register") $scope.register = true;
			}

			function formSubmit(){

				if ($scope.defaultBilling) {
					console.log("using default")
					$scope.billing_address = cartService.default_billing_address;
					$scope.useBillingForShipping = false;
				}

				if ($scope.useBillingForShipping) cartService.shipping_address = "use_billing";
				else cartService.shipping_address = {};

				$q(function(r){r()})
				.then(function(){
					if ($scope.register) return cartService.saveBillingAddress(true);
					else return true;
				})
				.then(function(){
					cartService.billing_address = $scope.billing_address;
					return cartService.saveBillingAddress();	
				})
				.then(cartService.saveShippingAddress)
				.then(function(){
					if ($scope.useBillingForShipping) return cartService.saveShippingMethod();
					else return true;
				})
				// .then(cartService.saveShippingMethod)
				.then(function(){
					if ($scope.useBillingForShipping) window.location.href = "#!/checkout/review";
					else window.location.href = "#!/checkout/shipping";
				})
			}


		}
})();


