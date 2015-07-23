(function(){
	angular
		.module('app')
		.controller('Product',Product);

		Product.$inject = [
			'$scope',
			'$routeParams',
			'commonData',
			"productModel",
			"categoryModel",
			"config",
			"$http",
			"$location",
			"$anchorScroll"
		];

		function Product($scope,$routeParams, commonData,productModel,categoryModel, config, $http,$location,$anchorScroll){

			$scope.product = {};
			$scope.colors = commonData.colors;
			$scope.productOptions = {
				quantity: 1,
				otherItemsMenu: 0
			};
			$scope.switchOtherItems = switchOtherItems;
			$scope.random = random;
			$scope.commonData = commonData;
			$scope.openProduct = openProduct;
			commonData.header.shrinked = true;
			commonData.header.filterBarVisible = false;

			initialize();

			function initialize(){
				$anchorScroll();
				var id = $routeParams.id;

				productModel.find(id)
				.then(function(product){
					if (product) {
						$scope.product = product;
						return categoryModel.findAll();
					}
				})
				.then(function(categories){
					if (categories){
						productModel.loadRelations($scope.product,["category"]);
					}
					// $scope.product = _.merge(commonData.products[0],$scope.product);
					$scope.product = angular.extend(commonData.products[0],$scope.product);
					commonData.activeImage.url = $scope.product.image_url;

					buildSlides(0);

					commonData.header.breadcrumbVisible = true;
					commonData.header.breadcrumb = [
						{
							text: "Home",
							link:"/#!/"
						},
						{
							text: "Shop",
							link: "/#!/products/"
						},
						{
							text: $scope.product.category.name,
							link: "/#!/category/"+$scope.product.category.name
						},
						{
							text: $scope.product.name,
							link: ""
						}
					];	
				})

				productModel.findAll()
				.then(function(products){
					$scope.products = products;
					$scope.complementaryItems = $scope.products;
					$scope.relatedItems = $scope.products;
					switchOtherItems(0);
				})

					// if (!!$scope.product){

					// 	$http.get(config.API.basePath+"products")
					// 	.then(function(a,b,c){
					// 		if (a.status==200){
					// 			$scope.products = [];
					// 			Object.keys(a.data).forEach(function(i){
					// 				$scope.products.push(a.data[i]);
					// 			})
					// 			$scope.product.complementaryItems = $scope.products;
					// 			$scope.product.relatedItems = $scope.products;
					// 			switchOtherItems(0);								
					// 		}
					// 	})
					// }

					// var typesObj = _.indexBy(commonData.types,'id');

					// //populate products
					// commonData.products.forEach(function(product){
					// 	var populatedTypes = [];
					// 	if (!!product.types) product.types.forEach(function(type){
					// 		populatedTypes.push(typesObj[type]);
					// 	});
					// 	product.types = populatedTypes;
					// });


				// })


			}

			function buildSlides(sliceNum){
				// $scope.product.slides = _.uniq($scope.product.images);
				$scope.product.slides = $scope.product.images;
				$scope.product.slides.splice(sliceNum,2);
			}
			function switchOtherItems(menu){
				var otherItems = [];
				if (menu==0){
					otherItems = $scope.complementaryItems;
					$scope.productOptions.otherItemsMenu=0;
				}
				else if (menu==1){
					otherItems = $scope.relatedItems;
					$scope.productOptions.otherItemsMenu=1;
				}
				// $scope.otherItems = _.shuffle(otherItems);
				$scope.otherItems = otherItems;
			}
			function random(){
				return 0.5 - Math.random();
			}

			function openProduct(product){
				if (product){
					$location.path("/products/"+product.entity_id);
				}
			}


		}
})();