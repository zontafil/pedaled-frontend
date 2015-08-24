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
			$scope.total = {price:0};
			$scope.quantityChanged = quantityChanged;
			$scope.decQuantity = decQuantity;
			$scope.incQuantity = incQuantity;

			// window.setTimeout(function(){
			// 	debugger
			// },2000)

			initialize();

			function initialize(){
				console.log("initialized")
				$scope.total.price = 0;
				$scope.basket.forEach(function(item){
					var quantity = item.options.quantity || 0;
					var price = item.product.price || 0;
					$scope.total.price += quantity*price;
				})
			}

			function decQuantity(item){
				if (item) item.options.quantity--;
				initialize();
			}
			function incQuantity(item){
				if (item) item.options.quantity++;
				initialize();
			}

			function quantityChanged(item){
				if (item) initialize();
			}
		}
})();