(function(){
    angular
        .module('app')
        .controller('Home',Home);

        Home.$inject = ["$scope","commonData"]

        function Home($scope,commonData){

            commonData.header.breadcrumb = [];
            commonData.header.filterBarVisible = false;
            commonData.header.shrinked = false;
            $scope.viewPort = commonData.viewPort;

        	$scope.slides = [
                {
                    image: '/content/images_api/homeSlides/pedaled.jpg',
                    caption:{
                        title: 'Go Back Marco Polo',
                        text: 'This travelling opened his eyes to the world and created a fascination in the many cultures of the world. Alessandro had a desire to experience many of the last surviving indigenous ethnic cultures before the modern world and the Internet wipe them.',
                        top: '250px',
                        horizontalAlign: true,
                        width: '990px'
                    }
                },
                {
                    image: '/content/images_api/homeSlides/homebgexample.jpg',
                    caption:{
                        title: 'Go Back Marco Polo'
                        ,
                        text: 'This travelling opened his eyes to the world and created a fascination in the many cultures of the world. Alessandro had a desire to experience many of the last surviving indigenous ethnic cultures before the modern world and the Internet wipe them.',
                        top: '190px',
                        horizontalAlign: true,
                        width: '990px'
                    }
                },
                {
                    image: '/content/images_api/homeSlides/homebgexample2.jpg',
                    caption:{
                        title: 'Go Back Marco Polo',
                        text: 'This travelling opened his eyes to the world and created a fascination in the many cultures of the world. Alessandro had a desire to experience many of the last surviving indigenous ethnic cultures before the modern world and the Internet wipe them.',
                        top: '250px',
                        horizontalAlign: true,
                        width: '990px'
                    }
                }
        	];

        	$scope.homeContent = [
        		{
        			position: 0,
                    hasImages: true,
                    height:{
                        MD: "350px",
                        XS: "350px"
                    },
                    items:[
                        {
                            sizeMD: 6,
                            sizeXS: 12,
                            background: '/content/images_api/homeContent/img_01.jpg',
                            content:'<p>OUR STORY</p><h3><strong>Hideto Suzuki</strong></h3>',
                            link: 'http://www.google.it',
                        },
                        {
                            sizeMD: 6,
                            sizeXS: 12,
                            background: '/content/images_api/homeContent/img_01.jpg',
                            content:'<p>OUR STORY</p><h3><strong>Hideto Suzuki</strong></h3>',
                            link: 'http://www.google.it',
                        },
                    ]

                },
                {
                    position: 1,
                    items:[
                        {
                            sizeMD: 12,
                            sizeXS: 12,
                            content:'<p>"We make the garments. You decide how to live and ride with them.</p><p>PEdAL ED design and manifactures the finest quality cycling garments and accessories for demanding cyclist.<br>Our mission is to create timeless products with unique details',
                        },
                    ]

                },
                {
                    position: 2,
                    height:{
                        MD: "350px",
                        XS: "200px"
                    },
					hasImages: true,
        			items:[
        				{
        					sizeMD: 3,
        					sizeXS: 6,
        					background: '/content/images_api/homeContent/img_03.jpg',
        					content:'<p>FRIENDS</p><h3><strong>Ambassador</strong></h3>',
        					link: 'http://www.google.it',
        				},
        				{
        					sizeMD: 3,
        					sizeXS: 6,
        					background: '/content/images_api/homeContent/img_04.jpg',
        					content:'<p>EVENTS</p><h3><strong>London show</strong></h3>',
        					link: 'http://www.google.it',
        				},
        				{
        					sizeMD: 3,
        					sizeXS: 6,
        					background: '/content/images_api/homeContent/img_05.jpg',
        					content:'<p>PRODUCT TEST</p><h3><strong>Kaido Jersey</strong></h3>',
        					link: 'http://www.google.it',
        				},
        				{
        					sizeMD: 3,
        					sizeXS: 6,
        					background: '/content/images_api/homeContent/img_06.jpg',
        					content:'<p>INSTAGRAM</p><h3><strong>Contest</strong></h3>',
        					link: 'http://www.google.it',
        				},
        			]

        		}
        	];
            
        }
})();