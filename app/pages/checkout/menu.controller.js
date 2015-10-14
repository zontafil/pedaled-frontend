(function(){
	angular
		.module("app")
		.controller("CheckoutMenu",CheckoutMenu);

		CheckoutMenu.$inject = [
			"$scope",
			"utils",
			"security"
		];

		function CheckoutMenu($scope,utils,security){

			$scope.isPageActive = utils.isPageActive;
			$scope.security = security;
			$scope.changePage = changePage;

			function changePage(page){
				if (page) window.location.href = page;
			}

		}

})();