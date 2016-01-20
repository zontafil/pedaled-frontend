(function(){
	angular
		.module("app")
		.factory("analytics",AnalyticsService);

		AnalyticsService.$inject = [
			"config",
			$window
		];

		function AnalyticsService(config, $window){
			var service = {
				logPageLoad: logPageLoad
			};

			return service;

			function logPageLoad(scope, absoluteUrl, locationPath){
				if (absoluteUrl.indexOf(config.baseUrl) > 0) {
					scope.$on(‘$viewContentLoaded’, function(event) {
						console.log(‘tracked’);
						$window._gaq.push([‘_trackPageview’, locationPath]);
					});
				} else {
					console.log(‘not tracked’, locationPath);
				}
			}
		}
})();