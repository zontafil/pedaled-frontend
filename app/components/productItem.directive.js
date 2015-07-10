(function(){
	angular
		.module("app")
		.directive("productItem",productItem);

		productItem.$inject = ["productItemService"];

		function productItem(productItemService){

			var template = '<div class="product-item" style="height: {{height}}px;">'+
			  '<div class="product-image" style="height: {{imageHeight}}px; background-image: url({{product.image_url}});"></div>'+
			  '<div class="product-text">'+
			    '<h4 class="product-name">{{product.name}}</h4><span class="product-subname">{{product.subname}}</span>'+
			    '<div class="color-palette">'+
			      '<div ng-repeat="color in colors" style="background: {{color.value}};" class="color color"> </div>'+
			    '</div>'+
			    '<div class="price">&euro; {{product.final_price_with_tax}}'+
			    	// '<a href="/#!/products/{{product.entity_id}}">'+
			        // '<button class="btn btn-primary">DISCOVER</button></a>'+
			    '</div>'+
			  '</div>'+
			'</div>';

			var directive = {
				restrict: "EA",
				scope:{
					product: "=",
					colors: "="
				},
				link: link,
				template: template,
				replace: true
			}
			return directive;


			function link(scope,element,attrs){

				scope.getElementDimensions = getElementDimensions;
				scope.height = 0;
				scope.imageHeight = 0;

				scope.$watch(scope.getElementDimensions, function (newValue, oldValue) {
					scope.height = newValue.w;
					scope.imageHeight = newValue.w - 100;
					if (scope.height>productItemService.height) productItemService.height = scope.height;
					else scope.height = productItemService.height;
				}, true);	

				function getElementDimensions() {
				    return { 'h': element.height(), 'w': element.width() };
				};
			}
		}
})();

(function(){
	angular
		.module("app")
		.factory("productItemService",productItemService);

		productItemService.$inject = [];

		function productItemService(){
			var service = {
				height: 0
			}
			return service;
		}
})();