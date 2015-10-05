(function(){
	angular
		.module('app')
		.controller('Story',Story);

		Story.$inject = ['$scope','commonData','$routeParams','utils',"$anchorScroll","$sce"];

		function Story($scope,commonData,$routeParams,utils,$anchorScroll, $sce){
			initialize();

			function initialize(){
				$anchorScroll();
				var id = $routeParams.id;
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;

				var stories = commonData.stories;
				var storiesObj = utils.indexBy(stories,'id');
				var story = storiesObj[id];

				story.text = "<gallery items='story.gallery'>"+story.text+"</gallery>";

				$scope.story = story;
				$scope.story.textSafe = $sce.trustAsHtml($scope.story.text);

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