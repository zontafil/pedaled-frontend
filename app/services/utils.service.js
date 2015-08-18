(function(){
	angular
		.module("app")
		.factory("utils",utils);

		utils.$inject = [];

		function utils(){
			var service = {
				indexBy: indexBy
			}

			return service;

			function indexBy(arr,key){
				var ret = {};
				arr.forEach(function(item){
					if (item[key]) ret[item[key]] = item;
				})
				return ret;
			}
		}
})();