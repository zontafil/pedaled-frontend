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
			"$location"
		];

		function Products($scope,commonData, productModel,categoryModel,$http,config,$timeout,$location){

			$scope.colors = [
				{value: '#656725'},
				{value: '#186790'},
				{value: '#95481b'},
				{value: '#656725'},
				{value: '#186790'},
				{value: '#95481b'},
			];
			$scope.openProduct = openProduct;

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
				productModel.findAll()
				.then(function(products){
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