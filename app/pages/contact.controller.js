(function(){
	angular
		.module('app')
		.controller('Contact',Contact);

		Contact.$inject = ['$scope',"commonData","utils","$rootScope"];

		function Contact($scope,commonData,utils,$rootScope){
			utils.setSEOMetaTitle("");
			utils.setSEOMetaDescription("");
			utils.setSEOMetaKeywords("");
			utils.setSEOMetaContentLanguage("");

			$rootScope.indexPage.title = "Contact PEdALED";
			$rootScope.ogMeta.title = "Contact PEdALED";
  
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