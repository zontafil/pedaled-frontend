(function(){
	angular
		.module("app")
		.directive("productItem",productItem);

		productItem.$inject = [
			"productItemService",
			"config",
			"cartService"
		];

		function productItem(productItemService,config,cartService){

			Controller.$inject = ["$scope"];

			var directive = {
				restrict: "EA",
				scope:{
					product: "="
				},
				link: link,
				templateUrl: "components/productItem.html",
				replace: true,
				controller: Controller
			}
			return directive;

			function Controller($scope){

				$scope.activeImageIndex = 0;
				$scope.changeColor = changeColor;
				$scope.cartService = cartService;

				initialize();

				function initialize(){
					$scope.$watch("product",function(newValue,oldValue){
						var color = newValue.defaultColor;
						if ((!color) && (newValue.color) && (newValue.color.length)) color = newValue.color[0];
						if (color) changeColor(color);	
					})
				}

				function changeColor(color){
					if (color) $scope.activeImageIndex = searchGalleryForColor(color);
				}

				function searchGalleryForColor(color){
					//color: color object || color string/number
					if (typeof color == "string") color = parseInt(color);
					var colorIndex = 0;
					if (color){
						$scope.product.gallery.forEach(function(galleryItem,i){
							if (colorIndex) return;
							var filename = galleryItem.replace(/^.*\/|\.[^.]*$/g, '');
							var galleryColorId = parseInt(filename.slice(9,11));
							var galleryColor = config.colors[galleryColorId];

							if ((typeof color == "number") && (color==galleryColorId)) colorIndex = i; 
							else if ((galleryColor) && (galleryColor.string==color.admin_label)) colorIndex = i;

						})
					}
					return colorIndex;
				}
			}

			function link(scope,element,attrs){

				scope.getElementDimensions = getElementDimensions;
				// scope.height = 0;
				scope.imageHeight = 0;

				scope.$watch(scope.getElementDimensions, function (newValue, oldValue) {
					scope.height = newValue.w+130;
					scope.imageHeight = newValue.w - 30;
					if (scope.height>productItemService.height) productItemService.height = scope.height;
					else scope.height = productItemService.height;
				}, true);	

				function getElementDimensions() {
				    return { 'h': element[0].offsetHeight, 'w': element[0].offsetWidth};
				};
			}
		}
})();

(function(){
	angular
		.module("app")
		.factory("productItemService",productItemService);

		productItemService.$inject = [];

		function productItemService(){
			var service = {
				height: 0
			}
			return service;
		}
})();