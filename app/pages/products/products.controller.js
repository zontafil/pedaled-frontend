(function(){
	angular
		.module('app')
		.controller('Products',Products);

		Products.$inject = [
			'$scope',
			'commonData',
			"productModel",
			"categoryModel",
		 	"$http",
			"config",
			"$timeout",
			"$location",
			"cartService"
		];

		function Products($scope,commonData, productModel,categoryModel,$http,config,$timeout,$location,cartService){

			$scope.openProduct = openProduct;
			$scope.filters = commonData.productsFilters = {};
			$scope.commonData = commonData;

			initialize();

			function initialize(){
				commonData.header.menuVisible = false;
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = true;
				commonData.header.breadcrumbVisible = true;
				commonData.header.breadcrumb = [
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Shop",
						link: "/"
					}
				];	

				categoryModel.bindAll({},$scope,"categories");
				productModel.bindAll({},$scope,"products");
				productModel.findAll({storeId:cartService.activeStoreId})
				.then(function(products){

					products.forEach(function(product){
						product.loadAttributes();
					})

					return categoryModel.findAll();
				})
				.then(function(categories){
					categories.forEach(function(category){
						category.loadProducts();
					})
				})

			}

			function openProduct(product){
				if (product){
					$location.path("/products/"+product[productModel.idAttribute]);
				}
			}


		}
})();