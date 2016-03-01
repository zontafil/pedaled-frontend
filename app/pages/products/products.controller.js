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
			"cartService",
			"$q",
			"searchMode",
			"utils",
			"$rootScope"
		];

		function Products($scope,commonData, productModel,categoryModel,$http,config,$timeout,$location,cartService, $q, searchMode,utils,$rootScope){

			$scope.filters = commonData.productsFilters = {};
			$scope.commonData = commonData;
			$scope.categories = [];
			$scope.products = [];

			$scope.openProduct = openProduct;
			$scope.resetFilters = resetFilters;

			initialize();

			function initialize(){
				utils.setSEOMetaTitle("All Men's Cycling Clothing | PEdALED");
				utils.setSEOMetaDescription("At PEdALED we offer a big range of cycling products made in Italy including waterproof and windproof jackets, merino jerseys and high performance bib shorts.");
				utils.setSEOMetaKeywords("Accessories Shoes Bib Shorts Jackets Jerseys Baselayers Trousers Tops T-shirts");
				utils.setSEOMetaContentLanguage("en");
				$rootScope.indexPage.title = "All Men's Cycling Clothing | PEdALED";
				$rootScope.ogMeta.title = "All Men's Cycling Clothing | PEdALED";
            	$rootScope.ogMeta.description = "At PEdALED we offer a big range of cycling products made in Italy including waterproof and windproof jackets, merino jerseys and high performance bib shorts.";

				
				commonData.header.menuVisible = false;
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = true;
				commonData.header.breadcrumbVisible = true;
				$scope.breadcrumbList = {"en":[
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Shop",
						link: "/"
					}
				],
				"de":[
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Shop",
						link: "/"
					}
				],
				"jp":[
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "ショップ",
						link: "/"
					}
				]};	

				$scope.$watch(function() {
                  return $rootScope.language;
                }, function() {
                	if($rootScope.language){
                    	commonData.header.breadcrumb = $scope.breadcrumbList[$rootScope.language];
                	}
                }, true);

				//clear filters if not in search mode
				commonData.productsFilters = {};
				if (!searchMode) commonData.productsSearchText = null;

				categoryModel.bindAll({},$scope,"categories");

				productModel.findAll({storeId:cartService.activeStoreId})
				.then(function(products){
					return $q.all(products.map(function(product){
						return product.loadAttributes();
					}))
				})
				.then(function(products){
					$scope.products = products;
					return categoryModel.findAll();
				})
				.then(function(categories){
					categories.forEach(function(category){
						category.loadProducts($scope.products);
					})

				})

			}

			function openProduct(product){
				if (product){
					$location.path("/products/"+product[productModel.idAttribute]);
				}
			}

			function resetFilters(){
				commonData.productsFilters = {};
				commonData.productsSearchText = null;
			}

		}
})();