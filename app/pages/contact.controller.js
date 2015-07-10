(function(){
	angular
		.module('app')
		.controller('Contact',Contact);

		Contact.$inject = ['$scope',"commonData"];

		function Contact($scope,commonData){
			commonData.breadcrumb = [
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