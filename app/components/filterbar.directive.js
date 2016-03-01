(function(){
	angular
		.module("app")
		.directive("filterbar",filterbar);

		filterbar.$inject = [];

		function filterbar(){
			Controller.$inject = ["$scope","$rootScope"];

			return {
				restrict: "EA",
				replace: true,
				templateUrl: "components/filterbar.html",
				scope:{
					colors: "=",
					sizes: "=",
					filters: "=",
					searchtext: "="
				},
				controller: Controller
			}

			function Controller($scope,$rootScope){
				$scope.$watch(function() {
	              return $rootScope.language;
	            }, function() {
	            	if($rootScope.language){
	            		debugger;
		                $scope.colorLabel = $rootScope.i18n.header.color;
		                $scope.clearFilter = $rootScope.i18n.header.clear_filter;
		                $scope.clearFilters = $rootScope.i18n.header.clear_filters;
		                $scope.sizeLabel = $rootScope.i18n.header.size;
		                $scope.searchProductLabel = $rootScope.i18n.header.search_a_product;
	            	}
	            }, true);

				$scope.toggleFilterMenu = toggleFilterMenu;
				$scope.activeMenu = null;
				$scope.resetFilter = resetFilter;
				

				function resetFilter(filter){
					if (filter) delete $scope.filters[filter];
					else {
						$scope.filters.color = {};
						$scope.filters.size = {};
						$scope.searchtext = null;
					}
				}

				function toggleFilterMenu(menu){
					if (!menu) $scope.activeMenu = null;
						else if ($scope.activeMenu==menu) $scope.activeMenu = null;
						else $scope.activeMenu = menu;
				}
			}
		}
})();