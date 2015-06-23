(function(){
	angular
		.module('app')
		.directive('multiSlider',multiSlider);

		multiSlider.$inject = [];

		function multiSlider(){

			Controller.$inject = ['$scope'];

			return {
				scope:{
					slides: '=',
					items: '@',
					height: '@',
					activeImages: '='
				},
				link: link,
				restrict: 'EA',
				replace: true,
				controller: Controller,
				template: '<div class="multi-carousel row" style="height: {{height}}px;">'+
					'<div class="control left-control" ng-click="slideLeft()" style="width:{{slideLength}}px;"><i class="icon-icon_freccia"/></div>'+
					'<div class="control right-control" ng-click="slideRight()" style="width:{{slideLength}}px;"><i class="icon-icon_freccia"/></div>'+
					'<div class="carousel-content">'+
						'<div class="page" ng-repeat="page in slidesPages", ng-class="{\'prev\':$index==0,\'current\':$index==1,\'next\':$index==2}">'+
							'<div style="width:{{slideLength}}px;" class="slide" ng-repeat="slide in page">'+
								'<img ng-src="{{slide.image}}">'+
							'</div>'+
						'</div>'+
					'</div>'+
					'</div>'
			};

			function Controller($scope){
				$scope.slideLeft = slideLeft;

				function slideLeft(){

				}
			}

			function link(scope,element,attrs){
				scope.slideLength = element.width()/scope.items;
				scope.element = element;
				scope.items = parseInt(scope.items);
				scope.slidesPages = [];
				scope.slideLeft = slideLeft;
				scope.slideRight = slideRight;

				initialize();

				function initialize(){
					changePage(0);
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
					var items = parseInt(scope.items);
					if (typeof page == 'number'){
						scope.currentPage = page;
						var firstSlide = page * items;
						while (firstSlide>=scope.slides.length){
							firstSlide-=scope.slides.length;
						}

						//build slides to be included to the DOM (prev page, current page, next page)
						var slidesPages = [];
						
						//prev page
							if (page == (scope.currentPage+2)) slidesPages.push(scope.slidesPages[2]);
							else if (page == (scope.currentPage+1)) slidesPages.push(scope.slidesPages[1]);
							else {
								var page = [];
								for (var i=firstSlide-items;i<firstSlide;i++){
									page.push({image:getSlideItem(i)});
								}
								slidesPages.push(page);
							}
						//current page
							if (page == (scope.currentPage+1)) slidesPages.push(scope.slidesPages[2]);
							else if (page == (scope.currentPage-1)) slidesPages.push(scope.slidesPages[0]);
							else {
								var page = [];
								for (var i=firstSlide;i<firstSlide+items;i++){
									page.push({image:getSlideItem(i)});
								}
								slidesPages.push(page);
							}
						//next page
							if (page == (scope.currentPage-2)) slidesPages.push(scope.slidesPages[0]);
							else if (page == (scope.currentPage-1)) slidesPages.push(scope.slidesPages[1]);
							else {
								var page = [];
								for (var i=firstSlide+items;i<firstSlide+2*scope.items;i++){
									page.push({image:getSlideItem(i)});
								}
								slidesPages.push(page);
							}

						scope.slidesPages = slidesPages;

					}
				}

				function getSlideItem(i){
					var items = parseInt(scope.items);
					if (typeof i == 'number'){
						while (i<0) i+=scope.slides.length;
						while (i>=scope.slides.length) i-=scope.slides.length;
						var sll = scope.slides[i];
						// debugger
						return scope.slides[i];
					}
				}

			}
		}
})();