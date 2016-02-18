(function(){
	angular
		.module("app")
		.controller("Complete",Complete);

		Complete.$inject = [
			"commonData",
			"cartService",
			"utils",
			"$rootScope"
		];

		function Complete(commonData,cartService,utils,$rootScope){
			utils.setSEOMetaTitle("Order completed | PEdALED");
			utils.setSEOMetaDescription("");
			utils.setSEOMetaKeywords("order completed checkout");
			utils.setSEOMetaContentLanguage("en");

			$rootScope.indexPage.title = "Order completed | PEdALED";

			$rootScope.ogMeta.title = "Order completed | PEdALED";
            $rootScope.ogMeta.description = "";
			
			commonData.header.shrinked = true;

			cartService.fetchState({bypassCache:true});
		}
})();