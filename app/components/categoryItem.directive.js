(function(){
	angular
		.module("app")
		.directive("categoryItem",categoryItem);

		categoryItem.$inject = ["$rootScope"];

		function categoryItem($rootScope){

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

			}

		}
})();