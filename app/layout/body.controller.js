(function(){
	angular
		.module('app')
		.controller('Body',Body);

		Body.$inject = ['$scope','$location'];

		function Body($scope,$location){
			$scope.getBodyClass = getBodyClass;

			function getBodyClass(){
				return $location.path().split('/')[1];
			}

		}
})();