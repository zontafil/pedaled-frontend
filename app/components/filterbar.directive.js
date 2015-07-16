(function(){
	angular
		.module("app")
		.directive("filterbar",filterbar);

		filterbar.$inject = [];

		function filterbar(){
			return {
				restrict: "EA",
				replace: true,
				templateUrl: "components/filterbar.html",
				scope:{
					
				}
			}
		}
})();