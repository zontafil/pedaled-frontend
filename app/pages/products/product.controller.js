(function(){
	angular
		.module('app')
		.controller('Product',Product);

		Product.$inject = [
			'$scope',
			'$routeParams',
			'commonData',
			"productModel",
			"colorModel",
			"sizeModel",
			"categoryModel",
			"config",
			"$http",
			"$location",
			"$anchorScroll"
		];

		function Product($scope,$routeParams, commonData,productModel,colorModel,sizeModel,categoryModel, config, $http,$location,$anchorScroll){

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
			$scope.carouselItemsNumber = 6;
			$scope.addToCart = addToCart;
			$scope.changeSize = changeSize;
			$scope.changeColor = changeColor;
			commonData.header.shrinked = true;
			commonData.header.filterBarVisible = false;

			initialize();

			function initialize(){
				$anchorScroll();
				var id = $routeParams.id;

				colorModel.findAll();
				colorModel.bindAll({},$scope,"colors");
				sizeModel.findAll();
				sizeModel.bindAll({},$scope,"sizes");

				productModel.find(id)
				.then(function(product){
					if (product) {
						if (!product.models.length) return $q.reject("No models in this product");
						else{
							product.loadAttributes()
							.then(function(){
								product.indexAttributes();
								product.computeAttributesCombinations();
								setCurrentModel(product.models[0]);
							})
							$scope.product = product;
							return categoryModel.findAll();
						}
					}
				})
				.then(function(categories){
					$scope.product.loadCategories();
					$scope.product = angular.extend(commonData.products[0],$scope.product);
					if (($scope.currentModel) && ($scope.currentModel.gallery.length)) commonData.activeImage.url = $scope.currentModel.gallery[0];

					buildSlides(0);
					buildBreadcrumb();
				})
				.catch(function(err){
					throw new Error(err);
				})
				productModel.findAll()
				.then(function(products){
					$scope.products = products;
					$scope.complementaryItems = $scope.products;
					$scope.relatedItems = $scope.products;
					switchOtherItems(0);
				})

			}

			function addToCart(){
				commonData.basket.push({
					product: $scope.product,
					options: $scope.productOptions
				})
			}

			function buildBreadcrumb(){
				commonData.header.breadcrumbVisible = true;
				commonData.header.breadcrumb = [
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Shop",
						link: "/#!/products/"
					}
				];
				if ($scope.product.categories.length) commonData.header.breadcrumb.push(
					{
						text: $scope.product.categories[0].name,
						link: "/#!/category/"+$scope.product.categories[0].name
					}
				);
				commonData.header.breadcrumb.push(
					{
						text: $scope.product.name,
						link: ""
					}
				);

			}

			function buildSlides(sliceNum){
				// $scope.product.slides = _.uniq($scope.product.images);
				$scope.product.slides = $scope.product.gallery;
				// $scope.product.slides.splice(sliceNum,1);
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
					$location.path("/products/"+product[productModel.idAttribute]);
				}
			}

			function changeColor(color){
				if (color){
					var success = false;
					$scope.product.models.forEach(function(model){
						if (success) return;
						if ((model.color.id==color.id) && (model.size.id==$scope.currentModel.size.id)){
							success = true;
							$scope.currentModel = model;
						}
					})
					if (!success) $scope.product.models.forEach(function(model){
						if (success) return;
						if (model.color.id==color.id){
							$scope.currentModel = model;
							success = true;
						}
					})
				}
			}
			function changeSize(size){
				if (size){
					var success = false;
					$scope.product.models.forEach(function(model){
						if (success) return;
						if ((model.size.id==size.id) && (model.color.id==$scope.currentModel.color.id)){
							success = true;
							$scope.currentModel = model;
						}
					})
					if (!success) $scope.product.models.forEach(function(model){
						if (success) return;
						if (model.size.id==size.id){
							$scope.currentModel = model;
							success = true;
						}
					})
				}
			}

			function setCurrentModel(model){
				if (model){
					$scope.currentModel = model;
				}
			}

		}
})();