(function(){
	angular
		.module("app")
		.factory("utilsModels",utilsModels);

		utilsModels.$inject = [];

		function utilsModels(){
			return {
				loadHasManyRelations()
			}
		}
})();