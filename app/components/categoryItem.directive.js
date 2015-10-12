(function(){
	angular
		.module("app")
		.directive("categoryItem",categoryItem);

		categoryItem.$inject = ["productItemService"];

		function categoryItem(productItemService){

			var directive = {
				restrict: "EA",
				scope:{
					category: "="
				},
				link: link,
				templateUrl: "components/categoryItem.html",
				replace: true
			}
			return directive;

			function link(scope,element,attrs){

				scope.getElementDimensions = getElementDimensions;
				scope.getRightHeight = getRightHeight;
				scope.height = 0;
				scope.imageHeight = 0;

				// scope.$watch(scope.getElementDimensions, function (newValue, oldValue) {
				scope.$watch(scope.getRightHeight,function(newValue,oldValue){
					scope.height = newValue;
					scope.imageHeight = newValue - 100;
				}, true);	

				function getRightHeight(){
					return productItemService.height;
				}

				function getElementDimensions() {
					return { 'h': element[0].offsetHeight, 'w': element[0].offsetWidth};
				};
			}

		}
})();