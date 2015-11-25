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
			
			$scope.switchOtherItems = switchOtherItems;
			$scope.random = random;
			$scope.openProduct = openProduct;
			$scope.addToCart = addToCart;
			$scope.changeSize = changeSize;
			$scope.changeColor = changeColor;


			initialize();

			function initialize(){
				$anchorScroll();

				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;

				var id = $routeParams.id;
				var findByName = isNaN($routeParams.id); //id is a string, find by name instead of by id

				colorModel.findAll();
				colorModel.bindAll({},$scope,"colors");
				sizeModel.findAll();
				sizeModel.bindAll({},$scope,"sizes");

				var action;
				if (!findByName) action = productModel.findById($routeParams.id,cartService.activeStoreId);
				else action = productModel.findByName($routeParams.id,cartService.activeStoreId);

				action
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
					return categoryModel.findAll();
				})
				.then(function(categories){
					$scope.product.loadCategories();
					// $scope.product = angular.extend(commonData.products[0],$scope.product); //fill missing product info from commonData service. DEPRECATED

					buildBreadcrumb();
				})
				.then(function(){

					//hardcoded code for choosing the correct size chart page
					if ($scope.product.categories.length){
						var categoriesSecondPage = ["Bib Shorts","Trousers & Shorts"];
						var categoryName = $scope.product.categories[0].name;
						if (categoriesSecondPage.indexOf(categoryName)!=-1) $scope.sizechartItems = ["/content/images_api/sizechart/2.jpg"];
						else $scope.sizechartItems = ["/content/images_api/sizechart/1.jpg"];
					}
				})
				.catch(function(err){
					console.error(err);
				})


				//build complementary items
				productModel.findAll()
				.then(function(products){
					return $q.all(products.map(function(product){
						return product.loadAttributes();
					}))
				})
				.then(function(products){
					$scope.products = products;
					$scope.complementaryItems = $scope.products;
					$scope.relatedItems = $scope.products;
					switchOtherItems(0);
				})

				//set default sizechart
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

			function switchOtherItems(menu){
				//change otheritems/related products menu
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
					})
					setCurrentModel(currentModel);
				}
			}

		}
})();