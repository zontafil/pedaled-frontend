(function(){
	angular
		.module("app")
		.controller("Checkout",Checkout);

		Checkout.$inject = [
			"$scope",
			"commonData"
		];

		function Checkout($scope,commonData){

			initialize();

			function initialize(){

				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;
				commonData.header.breadcrumbVisible = true;
				commonData.header.breadcrumb = [
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Checkout",
						link: "/#!/checkout/"
					}
				];
			}

		}
})();