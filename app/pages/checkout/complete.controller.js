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
			
			commonData.header.shrinked = true;

			cartService.fetchState({bypassCache:true});
		}
})();