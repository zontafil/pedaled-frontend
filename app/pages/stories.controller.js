(function(){
	angular
		.module('app')
		.controller('Stories',Stories);

		Stories.$inject = ['$scope','commonData','$location','analytics'];

		function Stories($scope,commonData,$location,analytics){
			analytics.logPageLoad($scope, $location.absUrl(), $location.Path());
			commonData.header.shrinked = true;
			$scope.stories = commonData.stories;

			initialize();

			function initialize(){
				commonData.header.menuVisible = false;
				commonData.header.filterBarVisible = false;
				commonData.header.breadcrumb = [
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Stories",
						link: "/"
					}
				];	
			}



		}
})();