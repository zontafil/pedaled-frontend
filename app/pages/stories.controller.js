(function(){
	angular
		.module('app')
		.controller('Stories',Stories);

		Stories.$inject = ['$scope','commonData','utils','$rootScope'];

		function Stories($scope,commonData,utils,$rootScope){
			commonData.header.shrinked = true;
			$scope.stories = commonData.stories;

			initialize();

			function initialize(){
				utils.setSEOMetaTitle("Stories to Live and Ride | PEdALED");
				utils.setSEOMetaDescription("From Transcontinental Race to Australia Great Ocean Road, from Red Hook Criterium to Superenduro B-Road, our stories to dress, live and ride.");
				utils.setSEOMetaKeywords("Stories Tcr 2015 Tcr 2014 Tcr 2013 Dario Pegoretti Great Ocean Road Red Hook Criterium");
				utils.setSEOMetaContentLanguage("en");

				$rootScope.indexPage.title = "Stories to Live and Ride | PEdALED";

				$rootScope.ogMeta.title = "Stories to Live and Ride | PEdALED";
                $rootScope.ogMeta.description = "From Transcontinental Race to Australia Great Ocean Road, from Red Hook Criterium to Superenduro B-Road, our stories to dress, live and ride.";
				
				commonData.header.menuVisible = false;
				commonData.header.filterBarVisible = false;
				commonData.header.breadcrumb = [
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Stories",
						link: "/"
					}
				];	
			}



		}
})();