(function(){
    angular
        .module('app')
        .controller('Home',Home);

        Home.$inject = ["$scope","commonData", "NewsletterService","utils","$rootScope"];

        function Home($scope,commonData, NewsletterService,utils,$rootScope){

            commonData.header.breadcrumb = [];
            commonData.header.filterBarVisible = false;
            commonData.header.shrinked = false;
            $scope.viewPort = commonData.viewPort;
            $scope.slides = getSlides();
            $scope.newsletter = {
                email: null,
                alertMessage: null,
                loading: false,
                label: null,
                mobileLabel: null
            };

            //methods
            $scope.newsletterSubscribe = newsletterSubscribe;

            initialize();

        	$scope.homeContentList = {"de":[
                {
                    position: 0,
                    hasImages: true,
                    height:{
                        MD: "350px",
                        LG: "350px",
                        XS: "350px"
                    },
                    items:[
                        {
                            sizeMD: 6,
                            sizeXS: 12,
                            background: '/content/images_api/homeContent/new/new_arrivals.jpg',
                            content:'<p>Neue Produkte</p><h3><strong>Neue Produkte entdecken</strong></h3>',
                            link: '#!/newarrivals'
                        },
                        {
                            sizeMD: 6,
                            sizeXS: 12,
                            background: '/content/images_api/homeContent/new/bestseller.jpg',
                            content:'<p>Bestseller</p><h3><strong>einzigartige Fahrrad-Kollektion</strong></h3>',
                            link: '#!/bestseller',
                        },
                    ]

                },
                {
                    position: 1,
                    items:[
                        {
                            sizeMD: 12,
                            sizeXS: 12,
                            type: "text",
                            content:'<p><strong>design for cycling</strong></p><p>Durch innovatives Design, originär entwickelten Materialien und xxx.',
                        },
                    ]

                },
                {
                    position: 2,
                    height:{
                        MD: "350px",
                        LG: "350px",
                        XS: "200px"
                    },
                    hasImages: true,
                    items:[
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/ambassador.jpg',
                            content:'<p>TRANSCONTINENTAL RACE</p><h3><strong>eine nichtuntersützter Wettbewerb</strong></h3>',
                            link: '#!/stories/Transcontinental-Race-2015',
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/dresstoliveride.jpg',
                            content:'<p>#DRESSLIVERIDE</p><h3><strong>angezogen, um zu leben und zu fahren</strong></h3>',
                            link: '#!/instagram'
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/stories.jpg',
                            content:'<p>Storys</p><h3><strong>und Abenteuer</strong></h3>',
                            link: '/#!/stories',
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/madeinitaly.jpg',
                            content:'<p>DESIGNED IN JAPAN</p><h3><strong>Hergestellt in Italien</strong></h3>',
                            link: '#!/stories/From-Japan-To-The-World'
                        },
                    ]

                }
            ],
            "en":[
                {
                    position: 0,
                    hasImages: true,
                    height:{
                        MD: "350px",
                        LG: "350px",
                        XS: "350px"
                    },
                    items:[
                        {
                            sizeMD: 6,
                            sizeXS: 12,
                            background: '/content/images_api/homeContent/new/new_arrivals.jpg',
                            content:'<p>NEW ARRIVALS</p><h3><strong>check out what\'s new</strong></h3>',
                            link: '#!/newarrivals'
                        },
                        {
                            sizeMD: 6,
                            sizeXS: 12,
                            background: '/content/images_api/homeContent/new/bestseller.jpg',
                            content:'<p>BEST SELLER</p><h3><strong>unique cycling collection</strong></h3>',
                            link: '#!/bestseller',
                        },
                    ]

                },
                {
                    position: 1,
                    items:[
                        {
                            sizeMD: 12,
                            sizeXS: 12,
                            type: "text",
                            content:'<p><strong>design for cycling</strong></p><p>through innovative design, pioneering materials and sartorial experience we create unique cycling products for your everyday life.',
                        },
                    ]

                },
                {
                    position: 2,
                    height:{
                        MD: "350px",
                        LG: "350px",
                        XS: "200px"
                    },
                    hasImages: true,
                    items:[
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/ambassador.jpg',
                            content:'<p>TRANSCONTINENTAL RACE</p><h3><strong>an unsupported competition</strong></h3>',
                            link: '#!/stories/Transcontinental-Race-2015',
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/dresstoliveride.jpg',
                            content:'<p>#DRESSLIVERIDE</p><h3><strong>dress to live and ride</strong></h3>',
                            link: '#!/instagram'
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/stories.jpg',
                            content:'<p>STORIES</p><h3><strong>and adventures</strong></h3>',
                            link: '/#!/stories',
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/madeinitaly.jpg',
                            content:'<p>DESIGNED IN JAPAN</p><h3><strong>made in italy</strong></h3>',
                            link: '#!/stories/From-Japan-To-The-World'
                        },
                    ]

                }
            ],
            "jp":[
                {
                    position: 0,
                    hasImages: true,
                    height:{
                        MD: "350px",
                        LG: "350px",
                        XS: "350px"
                    },
                    items:[
                        {
                            sizeMD: 6,
                            sizeXS: 12,
                            background: '/content/images_api/homeContent/new/new_arrivals.jpg',
                            content:'<p>新着</p><h3><strong>新製品をチェックしてください</strong></h3>',
                            link: '#!/newarrivals'
                        },
                        {
                            sizeMD: 6,
                            sizeXS: 12,
                            background: '/content/images_api/homeContent/new/bestseller.jpg',
                            content:'<p>ベスト セラー</p><h3><strong>独自のサイクリング コレクション</strong></h3>',
                            link: '#!/bestseller',
                        },
                    ]

                },
                {
                    position: 1,
                    items:[
                        {
                            sizeMD: 12,
                            sizeXS: 12,
                            type: "text",
                            content:'<p><strong>design for cycling</strong></p><p>革新的なデザイン、先駆的な素材と豊富な経験を生かして、我々は、あなたの日常生活のために唯一無二のサイクリング製品を創造します。',
                        },
                    ]

                },
                {
                    position: 2,
                    height:{
                        MD: "350px",
                        LG: "350px",
                        XS: "200px"
                    },
                    hasImages: true,
                    items:[
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/ambassador.jpg',
                            content:'<p>TRANSCONTINENTAL RACE</p><h3><strong>サポートされていない競技会</strong></h3>',
                            link: '#!/stories/Transcontinental-Race-2015',
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/dresstoliveride.jpg',
                            content:'<p>#DRESSLIVERIDE</p><h3><strong>装い、生きるそして乗る</strong></h3>',
                            link: '#!/instagram'
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/stories.jpg',
                            content:'<p>物語</p><h3><strong>and adventures</strong></h3>',
                            link: '/#!/stories',
                        },
                        {
                            sizeMD: 3,
                            sizeXS: 6,
                            background: '/content/images_api/homeContent/new/madeinitaly.jpg',
                            content:'<p>日本でデザインされた</p><h3><strong>イタリア製</strong></h3>',
                            link: '#!/stories/From-Japan-To-The-World'
                        },
                    ]

                }
            ]};

            function getSlides(){
                var slides = [
                    {   
                        // or video
                        image: '/content/images_api/homeSlides/category-jerseys.jpg',
                        link: '/#!/category/Jerseys%20&%20Baselayers',
                        caption:{
                            backgrund: "transparent",
                            color: "white",
                            title: '',
                            text: '',
                            top: '190px',
                            horizontalAlign: true,
                            width: '990px'
                        }
                    },
                    {
                        image: '/content/images_api/homeSlides/category-bibshort.jpg',
                        link: '/#!/category/Bib%20Shorts',
                        caption:{
                            backgrund: "transparent",
                            color: "white",
                            title: '',
                            text: '',
                            top: '340px',
                            horizontalAlign: true,
                            width: '990px',
                            readMore: false
                        }
                    },
                    {
                        image: '/content/images_api/homeSlides/spring-is-near.jpg',
                        link: '/#!/products',
                        caption:{
                            backgrund: "transparent",
                            color: "white",
                            title: '',
                            text: '',
                            top: '190px',
                            horizontalAlign: true,
                            width: '990px'
                        }
                    }
                ];

                return slides.filter(function(slide){
                    if ((slide.video) && (isMobile.any)) return false;
                    else return true;
                })
            }

            function initialize(){
                utils.setSEOMetaTitle("Design for Cycling Clothing and Accessories | PEdALED");
                utils.setSEOMetaDescription("At PEdALED we create unique cycling clothing through innovative design, pioneering materials and sartorial experience. ");
                utils.setSEOMetaKeywords("jersey collection bib short range new arrivals bestseller design for cycling transcontinental race dressliveride stories designed in Japan");
                utils.setSEOMetaContentLanguage("en");

                $rootScope.indexPage.title = "Design for Cycling Clothing and Accessories | PEdALED";

                $rootScope.ogMeta.title = "Design for Cycling Clothing and Accessories | PEdALED";
                $rootScope.ogMeta.description = "At PEdALED we create unique cycling clothing through innovative design, pioneering materials and sartorial experience. ";


                $scope.newsletter.label = "";
                $scope.$watch(function() {
                  return $rootScope.language;
                }, function() {
                    debugger;
                  $scope.homeContent = $scope.homeContentList[$rootScope.language];
                }, true);
                
                // $scope.newsletter.label = "Keep in touch with PEdAL ED";
            }

            function newsletterSubscribe(){
                if ($scope.newsletter.email) {
                    $scope.newsletter.loading = true;
                    $scope.newsletter.label = null;
                    $scope.newsletter.mobileLabel = null;
                    NewsletterService.subscribe($scope.newsletter.email)
                    .then(function(response){
                        $scope.newsletter.loading = false;
                        $scope.newsletter.label = $rootScope.i18n.header.you_have_been_subscribed;
                        $scope.newsletter.mobileLabel = $rootScope.i18n.header.you_have_been_subscribed;
                    })
                    .catch(function(err){
                        $scope.newsletter.loading = false;
                        $scope.newsletter.label = err;
                        $scope.newsletter.mobileLabel = err;
                    })
                }

            }
            
        }
})();