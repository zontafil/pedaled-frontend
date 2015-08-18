(function(){
	angular
		.module("app")
		.directive("popover",popover);

		popover.$inject = [];

		function popover(){
			return {
				scope:{
					closed: "="
				},
				link: link,
				restrict: "EA",
				replace: true,
				templateUrl: "components/popover.html"
			};

			function link(scope,element,attrs){

			}
		}
})();