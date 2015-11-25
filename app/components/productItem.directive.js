//product box (whith title, image and color palette)

(function(){
	angular
		.module("app")
		.directive("productItem",productItem);

		productItem.$inject = [
			"config",
			"cartService"
		];

		function productItem(config,cartService){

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
				$scope.activeColor = null;
				$scope.changeColor = changeColor;
				$scope.cartService = cartService;
				$scope.openProductColor = openProductColor;

				initialize();

				function initialize(){
					$scope.$watch("product",function(newValue,oldValue){
						var color = newValue.defaultColor;
						if ((!color) && (newValue.color) && (newValue.color.length)) color = newValue.color[0];
						if (color) changeColor(color);	
					})
				}

				function changeColor(color){
					if (color) {
						$scope.activeImageIndex = searchGalleryForColor(color);
						$scope.activeColor = color;
					}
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

				function openProductColor(color){
					if (color) window.location.href = "/#!/products/"+$scope.product.id+"/"+color.id;	
					else window.location.href = "/#!/products/"+$scope.product.id;
				}
			}

			function link(scope,element,attrs){

			}
		}
})();
