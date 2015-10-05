(function(){
	angular
		.module("app")
		.directive("adaptToWindow",adaptToWindow);

		adaptToWindow.$inject = ["$window"];

		function adaptToWindow($window){
			return {
				scope:{},
				restrict: "EA",
				link: link
			}

			function link(scope,element,attrs){
				element.css("height",($window.innerHeight*0.8)+"px");
				scope.getWindowDimension = getWindowDimension;

				scope.$watch(scope.getWindowDimension, function (newValue, oldValue) {
					if (newValue!=oldValue) element.css("height",(newValue.h-30)+"px");
				}, true);

				function getWindowDimension() {
				    return { 'h': $window.innerHeight, 'w': $window.innerWidth };
				};
			}
		}
})();