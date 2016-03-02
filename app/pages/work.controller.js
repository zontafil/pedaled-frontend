(function(){
	angular
		.module('app')
		.controller('Work',Work);

		Work.$inject = ['$scope',"commonData","utils","$rootScope"];

		function Work($scope,commonData,utils,$rootScope){
			utils.setSEOMetaTitle("");
			utils.setSEOMetaDescription("");
			utils.setSEOMetaKeywords("");
			utils.setSEOMetaContentLanguage("");
			$rootScope.indexPage.title = "Work | PEdALED";
			$rootScope.ogMeta.title = "Work | PEdALED";

			commonData.header.breadcrumb = [];	
			commonData.header.filterBarVisible = false;
			commonData.header.shrinked = true;
		}
})();