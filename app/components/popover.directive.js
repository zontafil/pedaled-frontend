(function(){
	angular
		.module("app")
		.directive("popover",popover);

		popover.$inject = [];

		function popover(){

			Controller.$inject = ["$scope", "NewsletterService", "$timeout","$rootScope"];

			return {
				scope:{
					closed: "="
				},
				link: link,
				restrict: "EA",
				replace: true,
				templateUrl: "components/popover.html",
				controller: Controller
			};

			function Controller($scope, NewsletterService, $timeout,$rootScope){

				$scope.email = null;
				$scope.subscribe = subscribe;
				$scope.subscribing = false;
				$scope.subscribed = false;

				$scope.$watch(function() {
	              return $rootScope.language;
	            }, function() {
	            	debugger;
	            	if($rootScope.language){
		                $scope.stayUpLabel = $rootScope.i18n.popover.stay_up_to_date;
		                $scope.subscribeLabel = $rootScope.i18n.header.subscribe;
		                $scope.subscribingLabel = $rootScope.i18n.header.subscribing;
		                $scope.wePromiseLabel = $rootScope.i18n.popover.we_promise;
	            	}
	            }, true);

				function subscribe(){
				    if ($scope.email) {
				        $scope.subscribing = true;
				         
				        $scope.alertMessage = null;
				        NewsletterService.subscribe($scope.email)
				        .then(function(response){
				            $scope.subscribing = false;
				            $scope.alertMessage = $rootScope.i18n.header.you_have_been_subscribed;
				            $scope.subscribed = true;

				            $timeout(function(){
				            	$scope.closed = true;
				            },2000)
				        })
				        .catch(function(err){
				            $scope.subscribing = false;
				            $scope.alertMessage = err;
				        })
				    }

				}

			}

			function link(scope,element,attrs){

			}
		}
})();