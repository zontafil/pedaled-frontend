(function(){
	angular
		.module('app')
		.controller('Product',Product);

		Product.$inject = ['$scope','$routeParams', 'commonData', 'lodash',"productModel", "config", "$http"];

		function Product($scope,$routeParams, commonData, _,productModel, config, $http){

			$scope.product = {};
			$scope.colors = commonData.colors;
			$scope.productOptions = {};

			initialize();

			function initialize(){
				var id = $routeParams.id;

				productModel.find(id)
				.then(function(product){

					$scope.product = _.merge(commonData.products[0], product);


					$scope.productOptions = {
						quantity: 0,
						otherItemsMenu: 0
					};
					$scope.switchOtherItems = switchOtherItems;
					$scope.random = random;

					// commonData.products.forEach(function(product){
					// 	if (product.id==id) $scope.product = product;

					// 	//build related items
					// });

					if (!!$scope.product){

						$http.get(config.API.basePath+"products")
						.then(function(a,b,c){
							if (a.status==200){
								$scope.products = [];
								Object.keys(a.data).forEach(function(i){
									$scope.products.push(a.data[i]);
								})
								$scope.product.complementaryItems = $scope.products;
								$scope.product.relatedItems = $scope.products;
								switchOtherItems(0);								
							}
						})
					}

					var typesObj = _.indexBy(commonData.types,'id');

					//populate products
					commonData.products.forEach(function(product){
						var populatedTypes = [];
						if (!!product.types) product.types.forEach(function(type){
							populatedTypes.push(typesObj[type]);
						});
						product.types = populatedTypes;
					});

					buildSlides(0);

				})


			}

			function buildSlides(sliceNum){
				$scope.product.slides = _.uniq($scope.product.images);
				$scope.product.slides.splice(sliceNum,2);
			}
			function switchOtherItems(menu){
				var otherItems = [];
				if (menu==0){
					otherItems = $scope.product.complementaryItems;
					$scope.productOptions.otherItemsMenu=0;
				}
				else if (menu==1){
					otherItems = $scope.product.relatedItems;
					$scope.productOptions.otherItemsMenu=1;
				}
				$scope.otherItems = _.shuffle(otherItems);
			}
			function random(){
				return 0.5 - Math.random();
			}

		}
})();