(function(){
	angular
		.module("app")
		.controller("Payment",Payment);

		Payment.$inject = [
			"$scope",
			"cartService",
			"commonData"
		];

		function Payment($scope,cartService,commonData){

			$scope.cartService = cartService;
			$scope.proceed = proceed;
			$scope.creditCardTypes = cartService.creditCardTypes;
			$scope.validationError = "";
			$scope.loading = true;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState()
				.then(function(state){
					cartService.payment.method = "ccsave";
				})
			}

			function proceed(){
				$scope.loading = true;

				cartService.savePaymentMethod()
				.then(function(){
					window.location.href = "#!/checkout/review";
				})
				.catch(function(err){
					$scope.validationError = err;
					$scope.loading = false;
				})
			}


		}
})();