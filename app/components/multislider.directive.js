(function(){
	angular
		.module('app')
		.directive('multiSlider',multiSlider);

		multiSlider.$inject = ["$timeout"];

		function multiSlider($timeout){

			Controller.$inject = ['$scope'];

			return {
				scope:{
					slides: '=',
					activeImage: '=',
					items: '@',
					ratio: "@",
					height: "@"
				},
				link: link,
				restrict: 'EA',
				replace: true,
				controller: Controller,
				templateUrl: "components/multislider.html"
			};

			function Controller($scope){
				$scope.slideLeft = slideLeft;
				function slideLeft(){

				}
			}

			function link(scope,element,attrs){
				scope.element = element;
				scope.items = parseInt(scope.items);
				scope.ratio = parseInt(scope.ratio);
				scope.slidesPages = [];
				scope.slideLeft = slideLeft;
				scope.slideRight = slideRight;
				scope.getElementDimensions = getElementDimensions;

				initialize();

				function initialize(){
					changePage(0);

					scope.$watch(scope.getElementDimensions, function (newValue, oldValue) {
						scope.slideLength = newValue.w/scope.items;
						scope.slideHeight = newValue.w/scope.items/scope.ratio;
						scope.carouselHeight = (scope.ratio) ? newValue.w/scope.items/scope.ratio : scope.height;
					}, true);

					scope.$watch("slides",function(newValue,oldValue){
						element.addClass("no-animation");
						$timeout(function(){
							element.removeClass("no-animation");
						},100);
						changePage(0);		
					})
				}

				function slideLeft(){
					scope.element.removeClass('right');
					scope.element.addClass('left');
					changePage(scope.currentPage-1);
				}
				function slideRight(){
					scope.element.removeClass('left');
					scope.element.addClass('right');
					changePage(scope.currentPage+1);
				}

				function changePage(page){

					if (!scope.slides.length) {
						scope.slidesPages = [[]];
						return;
					}
					var items = parseInt(scope.items);
					if (typeof page == 'number'){
						scope.currentPage = page;
						var firstSlide = page * items;
						while (firstSlide>=scope.slides.length){
							firstSlide-=scope.slides.length;
						}

						//build slides to be included to the DOM
						var page = [];
						for (var i=firstSlide;i<firstSlide+items;i++){
							page.push({image:getSlideItem(i)});
						}
						scope.slidesPages = [page];

					}
				}

				function getSlideItem(i){
					var items = parseInt(scope.items);
					if (typeof i == 'number'){
						while (i<0) i+=scope.slides.length;
						while (i>=scope.slides.length) i-=scope.slides.length;
						return scope.slides[i];
					}
				}

				function getElementDimensions() {
					return { 'h': element[0].offsetHeight, 'w': element[0].offsetWidth};
				};


			}
		}
})();