(function(){
	angular
		.module('app')
		.controller('Contact',Contact);

		Contact.$inject = ['$scope',"commonData", "$location", "analytics"];

		function Contact($scope,commonData,$location,analytics){

			analytics.logPageLoad($scope, $location.absUrl(), $location.Path());

			commonData.header.shrinked = true;
			commonData.header.filterBarVisible = false;
			commonData.header.breadcrumb = [
				{
					text: "Home",
					link:"/#!/"
				},
				{
					text: "contact",
					link: "/"
				}
			];
		}
})();