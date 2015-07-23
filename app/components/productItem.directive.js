(function(){
	angular
		.module("app")
		.directive("productItem",productItem);

		productItem.$inject = ["productItemService"];

		function productItem(productItemService){

			var directive = {
				restrict: "EA",
				scope:{
					product: "=",
					colors: "="
				},
				link: link,
				templateUrl: "components/productItem.html",
				replace: true
			}
			return directive;


			function link(scope,element,attrs){

				scope.getElementDimensions = getElementDimensions;
				scope.height = 0;
				scope.imageHeight = 0;

				scope.$watch(scope.getElementDimensions, function (newValue, oldValue) {
					scope.height = newValue.w;
					scope.imageHeight = newValue.w - 100;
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