(function(){
	angular
		.module('app')
		.controller('Story',Story);

		Story.$inject = ['$scope','commonData','$routeParams','utils',"$anchorScroll"];

		function Story($scope,commonData,$routeParams,utils,$anchorScroll){
			initialize();

			function initialize(){
				$anchorScroll();
				var id = $routeParams.id;
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;

				var stories = commonData.stories;
				var storiesObj = utils.indexBy(stories,'id');
				$scope.story = storiesObj[id];

				commonData.header.breadcrumbVisible = true;	
				commonData.header.breadcrumb = [
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Stories",
						link:"/#!/stories"
					},
					{
						text: $scope.story.title,
						link:""
					}
				]
			}
		}
})();