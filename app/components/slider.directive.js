(function(){
	angular
		.module('app')
		.directive('slider',slider);

		slider.$inject = ['$window',"$interval","config","utilsUI","$window"];

		function slider($window,$interval,config,utilsUI,$window){

			Controller.$inject = ['$scope'];

			return {
				scope:{
					slides: "=",
					activeImages: '='
				},
				link: link,
				restrict: 'EA',
				replace: true,
				controller: Controller,
				template: '<div class="single-carousel row" style="height: {{height}}px;">'+
					'<div class="control left-control" ng-click="slideLeft()"><i class="glyphicon glyphicon-chevron-left"/></div>'+
					'<div class="control right-control" ng-click="slideRight()"><i class="glyphicon glyphicon-chevron-right"/></div>'+
					'<div class="carousel-content">'+
						'<div class="page current" ng-repeat="page in slidesPages">'+
							'<div style="width: 100%;" class="slide" ng-repeat="slide in page">'+
								'<img ng-src="{{slide.image}}">'+
								'<div style="top: {{slide.caption.top}}; width: {{slide.caption.width}}" ng-class="{\'horizontal-align\':slide.caption.horizontalAlign}" class="caption">'+
								  '<h2>{{slide.caption.title}}</h2>'+
								  '<p>{{slide.caption.text}}</p>'+
								  '<a href="/#!/stories" class="read-more">Read More</a>'+
								'</div>'+
							'</div>'+
						'</div>'+
					'</div>'+
					'<div class="slide-counter">'+
						'<div class="counter-item" ng-click="changePageAnimated($index)" ng-repeat="counter in slides" ng-class="{\'active\': $index==currentPage}"></div>'+
					'</div>'+
					'<div ng-click="scrollDown()" class="discover-action"><img src="/content/images/arrow_down_red.png"></div>'+
					'</div>'
			};

			function Controller($scope){
			}

			function link(scope,element,attrs){
				scope.element = element;
				scope.slidesPages = [];
				scope.slideLeft = slideLeft;
				scope.slideRight = slideRight;
				scope.getElementDimensions = getElementDimensions;
				scope.getWindowDimension = getWindowDimension;
				scope.changePage = changePage;
				scope.changePageAnimated = changePageAnimated;
				scope.scrollDown = scrollDown;

				initialize();

				function initialize(){
					scope.items = 1;
					scope.height = $window.innerHeight-30;

					scope.$watch(scope.getWindowDimension, function (newValue, oldValue) {
						if (newValue!=oldValue) scope.height = newValue.h-30;
					}, true);

					setInterval();

					changePage(0);
				}

				function scrollDown(){
					utilsUI.scrollWindowTo($window.innerHeight/100*80,200);
				}

				function slideLeft(){
					if (scope.slides.length>1){
						scope.element.removeClass('right');
						scope.element.addClass('left');
						changePage(scope.currentPage-1);
					}
				}
				function slideRight(){
					if (scope.slides.length>1){
						scope.element.removeClass('left');
						scope.element.addClass('right');
						changePage(scope.currentPage+1);
					}
				}

				function changePageAnimated(page){
					if (scope.interval) $interval.cancel(scope.interval);
					setInterval();

					if (scope.currentPage<page){
						scope.element.removeClass('left');
						scope.element.addClass('right');
						changePage(page);
					}
					else if (scope.currentPage>page){
						scope.element.removeClass('right');
						scope.element.addClass('left');
						changePage(page);
					}
				}

				function setInterval(){
					scope.interval = $interval(function(){
						slideRight();
					},config.carousel.interval);	
				}

				function changePage(page){

					var items = parseInt(scope.items);
					if (typeof page == 'number'){
						while (page>=scope.slides.length) page -= scope.slides.length;
						while (page<0) page+=scope.slides.length;
						scope.currentPage = page;

						var firstSlide = page * items;

						//build slides to be included to the DOM
						scope.slidesPages = [[scope.slides[page]]];
					}
				}

				function getElementDimensions() {
				    return { 'h': element.height(), 'w': element.width() };
				};
				function getWindowDimension() {
				    return { 'h': $window.innerHeight, 'w': $window.innerWidth };
				};


			}
		}
})();