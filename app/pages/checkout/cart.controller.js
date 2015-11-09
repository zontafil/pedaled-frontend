(function(){
	angular
		.module("app")
		.controller("Cart",Cart);

		Cart.$inject = [
			"$scope",
			"commonData",
			"cartService",
			"security",
			"$q"
		];

		function Cart($scope,commonData,cartService,security,$q){

			$scope.cartService = cartService;
			$scope.total = {price:0};
			$scope.items = [];
			$scope.loading = false;
			$scope.error = null;

			//methods
			$scope.decQuantity = decQuantity;
			$scope.incQuantity = incQuantity;
			$scope.quantityChanged = quantityChanged;
			$scope.openNextPage = openNextPage;
			$scope.changePage = changePage;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;
				commonData.header.breadcrumbVisible = false;

				cartService.fetchState({bypassCache:true})
				.then(function(){
					return cartService.populateCart();
				})
				.then(function(){
					$scope.items = cartService.items;
					$scope.totals = cartService.totals;
				})

			}

			function decQuantity(item){
				if (item) item.quantity--;
				computeManualTotals();
				quantityChanged(item);
			}
			function incQuantity(item){
				if (item) item.quantity++;
				computeManualTotals();
				quantityChanged(item);
			}

			function quantityChanged(item){
				if (item) item.changed = true;
			}

			function computeManualTotals(){
				//bypass magento and compute manual totals...
				//it's not a good idea, but delete/readd products every time was too slow.
				var total = 0;
				$scope.items.forEach(function(item){
					total += item.price*item.quantity;
				})
				$scope.totals.grand_total = {value: total};
				$scope.totals.subtotal = {value: total};
			}

			function openNextPage(){

				$scope.loading = true;

				//check if some items are changed, and save them (magento requires to delete and readd the products)
				var itemsToSave = $scope.items.filter(function(item){
						if (item.changed) return true;
						else return false;
					});

				$q.all(itemsToSave.map(function(item){
					return cartService.removeItem(item.id);
				}))
				.then(function(){
					return $q.all(itemsToSave.map(function(item){
						return cartService.addToCart(item.id,item.quantity);
					}))
				})
				.then(function(){
					window.location.href = (security.isAuthenticated()) ? "#!/checkout/billing" : "#!/checkout/signin";
				})
				.catch(function(err){
					$scope.error = err;
				})


			}
			function changePage(page){
				if (page) window.location.href = page;
			}
		}
})();