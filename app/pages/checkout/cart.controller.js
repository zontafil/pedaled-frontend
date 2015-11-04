(function(){
	angular
		.module("app")
		.controller("Cart",Cart);

		Cart.$inject = [
			"$scope",
			"commonData",
			"cartService",
			"security"
		];

		function Cart($scope,commonData,cartService,security){

			$scope.cartService = cartService;
			$scope.total = {price:0};
			$scope.quantityChanged = quantityChanged;
			$scope.items = [];

			//methods
			$scope.decQuantity = decQuantity;
			$scope.incQuantity = incQuantity;
			$scope.openNextPage = openNextPage;
			$scope.changePage = changePage;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;
				commonData.header.breadcrumbVisible = false;

				cartService.fetchState({byPassCache:true})
				.then(function(){
					return cartService.populateCart();
				})
				.then(function(){
					$scope.items = cartService.items;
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

			function openNextPage(){
				window.location.href = (security.isAuthenticated()) ? "#!/checkout/billing" : "#!/checkout/signin";
			}
			function changePage(page){
				if (page) window.location.href = page;
			}
		}
})();