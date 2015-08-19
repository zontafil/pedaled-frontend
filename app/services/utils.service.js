(function(){
	angular
		.module("app")
		.factory("utils",utils);

		utils.$inject = [];

		function utils(){
			var service = {
				indexBy: indexBy,
				normalizeUrl: normalizeUrl
			}

			return service;

			function indexBy(arr,key){
				var ret = {};
				arr.forEach(function(item){
					if (item[key]) ret[item[key]] = item;
				})
				return ret;
			}
			function normalizeUrl(url){
				//convert href link to $location.path link
				if (url){
					if (url.indexOf("/#!/")!=-1) return url.split("/#!")[1];
					if (url.indexOf("/#/")!=-1) return url.split("/#")[1];
				}
			}
		}
})();