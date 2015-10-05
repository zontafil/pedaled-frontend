(function(){
	angular
		.module("app")
		.controller("Complete",Complete);

		Complete.$inject = [
			"commonData"
		];

		function Complete(commonData){
			commonData.header.shrinked = true;
		}
})();