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

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				cartService.fetchState()
				.then(function(state){
					cartService.payment.method = "ccsave";
				})
			}

			function proceed(){
				cartService.savePaymentMethod()
				.then(function(){
					window.location.href = "#!/checkout/review";
				})
				.catch(function(err){
					$scope.validationError = err;
				})
			}

			$scope.porcodio = function(value){
				debugger
			}

		}
})();