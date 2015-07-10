(function(){
	angular
		.module('app')
		.controller('Stories',Stories);

		Stories.$inject = ['$scope','commonData'];

		function Stories($scope,commonData){
			$scope.stories = commonData.stories;

			initialize();

			function initialize(){
				commonData.header.menuVisible = false;

				commonData.breadcrumb = [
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