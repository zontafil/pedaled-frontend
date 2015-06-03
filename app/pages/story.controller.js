(function(){
	angular
		.module('app')
		.controller('Story',Story);

		Story.$inject = ['$scope','commonData','$routeParams','lodash'];

		function Story($scope,commonData,$routeParams,_){
			initialize();

			function initialize(){
				var id = $routeParams.id;

				var stories = commonData.stories;
				var storiesObj = _.indexBy(stories,'id');

				$scope.story = storiesObj[id];

			}
		}
})();