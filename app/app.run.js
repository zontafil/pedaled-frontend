(function(){
	angular
		.module("app")
		.run(Run);

		Run.$inject = ["config","commonData"];

		function Run(config,commonData){
			if (config.screenSize.xs>=window.screen.width) commonData.viewPort = "XS";
			else commonData.viewPort = "MD";
		}
})();