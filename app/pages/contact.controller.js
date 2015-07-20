(function(){
	angular
		.module('app')
		.controller('Contact',Contact);

		Contact.$inject = ['$scope',"commonData"];

		function Contact($scope,commonData){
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