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
			"$anchorScroll",
			"$q",
			"cartService",
			"alertService"
		];

		function Product($scope,$routeParams, commonData,productModel,colorModel,sizeModel,categoryModel, config, $http,$location,$anchorScroll,$q,cartService, alertService){

			$scope.product = {};
			$scope.colors = commonData.colors;
			$scope.currentModel = {};
			$scope.productOptions = {
				quantity: 1,
				otherItemsMenu: 0
			};
			$scope.carouselItemsNumber = 6;
			$scope.activeImage = {};
			$scope.addingToCart = false;
			$scope.commonData = commonData;
			$scope.cartService = cartService;
			$scope.sizechartActive = false;
			$scope.sizechartItems = [];
			$scope.currentRelatedField = "similar"; // active related prducts tab (similar/upsell/crosssell)
			$scope.loading = false;
			
			$scope.openProduct = openProduct;
			$scope.addToCart = addToCart;
			$scope.changeSize = changeSize;
			$scope.changeColor = changeColor;

			initialize();

			function initialize(){
				$scope.loading = true;

				$anchorScroll();

				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;

				colorModel.findAll();
				colorModel.bindAll({},$scope,"colors");
				sizeModel.findAll();
				sizeModel.bindAll({},$scope,"sizes");

				productModel.findByNameOrId($routeParams.id,cartService.activeStoreId)
				.then(function(product){
					if (!product) return $q.reject("Can't fetch product");
					else{
						if (!product.models.length) return $q.reject("No models in this product");
						else return product.loadAttributes();
					}
				})
				.then(fillModelsGalleries) //if there are too few images in a model, fill them from other models
				.then(function(product){

					//set model on scope
					$scope.product = product;
					product.computeAttributesCombinations();
					setCurrentModelByColor($routeParams.colorId); //try to set a color if colorId is set, else set the first model
					product.indexAttributes();
					$scope.loading = false;

					return product;
				})
				.then(function(product){
					return product.loadRelatedProducts();
				})
				.then(function(){
					//load parent category info
					return categoryModel.findAll()
						.then(function(){
							return $scope.product.loadCategories();
						})
				})
				.then(function(){
					buildBreadcrumb();

					//hardcoded code for choosing the correct size chart page, to remove when CMS is ready
					if ($scope.product.categories.length){
						var categoriesSecondPage = ["Bib Shorts","Trousers & Shorts"];
						var categoryName = $scope.product.categories[0].name;
						if (categoriesSecondPage.indexOf(categoryName)!=-1) $scope.sizechartItems = ["/content/images_api/sizechart/2.jpg"];
						else $scope.sizechartItems = ["/content/images_api/sizechart/1.jpg"];
					}
				})
				.catch(function(err){
					$scope.loading = false;
					console.error(err);
				})

				//set default sizechart, hardcoded... should be removed when the CMS is ready
				$scope.sizechartItems = [
					"/content/images_api/sizechart/1.jpg"
				]

			}

			function fillModelsGalleries(product){
				//fill galleries of products if there are too few images
				//we have to fill all models... fill model i with images from model j
				// return product;

				product.models.forEach(function(model,i){
					if (!model.gallery) model.gallery = [];

					for (var imageIndex=0;imageIndex<=4;imageIndex++){
						//try to get second,third,fourth images from other models (skip the first, because they're all the same)
						if (model.gallery.length<6) product.models.forEach(function(modelFill,j){
							if ((model.gallery.length>=6) || (i==j)) return;
							else if (!modelFill.gallery[imageIndex]) return;
							else if (model.gallery.indexOf(modelFill.gallery[imageIndex])==-1) {
								model.gallery.push(modelFill.gallery[imageIndex]);
							}
						})
					}
				})

				return product;
			}

			function addToCart(){
				$scope.addingToCart = true;
				cartService.addToCart($scope.currentModel.id,$scope.productOptions.quantity)
				.then(function(){
					$scope.addingToCart = false;
					alertService.lastMessage = {
						name: $scope.product.name,
						image: ($scope.product.gallery) ? $scope.product.gallery[0] : null,
						price: $scope.product.price*$scope.productOptions.quantity,
						subTotal: cartService.subTotal
					};
				})
				.catch(function(err){
					//TODO: manage error in a message box?
					$scope.addingToCart = false;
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
							setCurrentModel(model);
						}
					})
					if (!success) $scope.product.models.forEach(function(model){
						if (success) return;
						if (model.color.id==color.id){
							setCurrentModel(model);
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
							setCurrentModel(model);
						}
					})
					if (!success) $scope.product.models.forEach(function(model){
						if (success) return;
						if (model.size.id==size.id){
							setCurrentModel(model);
							success = true;
						}
					})
				}
			}

			function setCurrentModel(model){
				if (model){
					$scope.currentModel = model;
					$scope.productOptions.quantity = (model.quantity) ? 1 : 0;
					$scope.activeImage.url = (model.gallery.length) ? model.gallery[0] : "";
				}
				else{
					//set a placeholder model if model is not present
					$scope.currentModel = {
						name: "-",
						description: "-",
					}
				}
			}

			function setCurrentModelByColor(colorId){
				if (!colorId) setCurrentModel($scope.product.models[0]);
				else{
					var currentModel;
					$scope.product.models.forEach(function(model){
						if (currentModel) return;
						if (model.color.id==colorId) currentModel = model;
						console.log(model.color.id+" --- "+colorId)
					})

					if (!currentModel) console.warn("Can't find a suitable color");
					else setCurrentModel(currentModel);
				}
			}

		}
})();