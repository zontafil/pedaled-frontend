(function(){
	angular
		.module('app')
		.controller('Stories',Stories);

		Stories.$inject = ['$scope','commonData'];

		function Stories($scope,commonData){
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