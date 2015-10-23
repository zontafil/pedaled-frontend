(function(){
	angular
		.module("app")
		.controller("Complete",Complete);

		Complete.$inject = [
			"commonData",
			"cartService"
		];

		function Complete(commonData,cartService){
			commonData.header.shrinked = true;

			cartService.fetchState({bypassCache:true});
		}
})();