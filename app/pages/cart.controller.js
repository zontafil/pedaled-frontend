(function(){
	angular
		.module("app")
		.controller("Cart",Cart);

		Cart.$inject = [
			"$scope",
			"commonData"
		];

		function Cart($scope,commonData){

			$scope.basket = commonData.basket;

			initialize();

			function initialize(){

			}
		}
})();