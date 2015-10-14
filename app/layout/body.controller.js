(function(){
	angular
		.module('app')
		.controller('Body',Body);

		Body.$inject = ['$scope','$location',"config", "alertService"];

		function Body($scope,$location,config, alertService){
			$scope.getBodyClass = getBodyClass;
			$scope.popoverClosed = false;
			$scope.popoverTimes = config.popover.popoverTimes;
			$scope.alertService = alertService;

			initialize();

			function initialize(){
				//inc site load counter
				var siteLoadCounter = parseInt(localStorage.getItem("siteLoadCounter"));
				siteLoadCounter = (siteLoadCounter) ? siteLoadCounter+1: 1;
				localStorage.setItem("siteLoadCounter",siteLoadCounter);
				$scope.siteLoadCounter = siteLoadCounter;	
			}

			function getBodyClass(){
				return $location.path().split('/')[1];
			}

		}
})();