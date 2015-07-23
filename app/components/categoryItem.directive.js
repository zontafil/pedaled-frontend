(function(){
	angular
		.module("app")
		.directive("categoryItem",categoryItem);

		categoryItem.$inject = [];

		function categoryItem(){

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
				scope.height = 0;
				scope.imageHeight = 0;

				scope.$watch(scope.getElementDimensions, function (newValue, oldValue) {
					scope.height = newValue.w;
					scope.imageHeight = newValue.w - 100;
				}, true);	

				function getElementDimensions() {
					return { 'h': element[0].offsetHeight, 'w': element[0].offsetWidth};
				};
			}

		}
})();