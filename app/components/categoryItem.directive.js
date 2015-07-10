(function(){
	angular
		.module("app")
		.directive("categoryItem",categoryItem);

		categoryItem.$inject = [];

		function categoryItem(){

			var template='<div class="category-item col-md-3" style="height: {{height}}px">'+
			  '<div class="category-image" style="height: {{imageHeight}}px; background-image: url({{category.image_url}});">'+
			    '<h3 class="category-name">{{category.display_name}}</h3>'+
			  '</div>'+
			  '<div class="category-bottom-bar">'+
			    '<p class="category-description">{{category.description}}</p>'+
			    '<div class="category-action"><a href="/#!/category/{{category.name}}">Shop All</a></div>'+
			  '</div>'+
			'</div>';

			var directive = {
				restrict: "EA",
				scope:{
					category: "="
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
				}, true);	

				function getElementDimensions() {
				    return { 'h': element.height(), 'w': element.width() };
				};
			}

		}
})();