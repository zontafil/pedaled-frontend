(function(){
    angular
        .module('app')
        .controller('Header',Header);

        Header.$inject = [
            '$scope',
            'commonData',
            "$location",
            "utils",
            "cartService",
            "security",
            "HeaderService",
            "colorModel",
            "sizeModel"
        ];

        function Header($scope,commonData,$location,utils,cartService,security, HeaderService,colorModel,sizeModel){

            $scope.commonData = commonData;
            $scope.cartService = cartService;
            $scope.HeaderService = HeaderService;
            $scope.security = security;
            $scope.customMessage = commonData.customMessage;
            $scope.mobileMenuActive = commonData.mobileMenuActive;
            $scope.infoMenuActive = false;
            $scope.menuActive = commonData.menuActive;
            $scope.activeBlock = "login";
            $scope.registerError = null;
            $scope.login = {};

            //methods
            $scope.toggleMenu = HeaderService.toggleMenu;
            $scope.login = cartService.login;
            $scope.selectChange = selectChange;
            $scope.setActiveCurrency = setActiveCurrency;
            $scope.toggleInfoMenu = HeaderService.toggleInfoMenu;
            $scope.register = register;
            $scope.openLink = openLink;
            $scope.login = login;

            $scope.currencies = [
                {
                    id: 1,
                    countryCode: "it",
                    country: "Italy",
                    currency: "Euro",
                    icon: "flag-icon-it",
                },
                {
                    id: 2,
                    countryCode: "en",
                    country: "UK",
                    currency: "Pound Sterling",
                    icon: "flag-icon-gb",
                },
                {
                    id: 3,
                    countryCode: "us",
                    country: "USA",
                    currency: "Dollar",
                    icon: "flag-icon-us",
                },
                {
                    id: 1,
                    countryCode: "it",
                    country: "Italy",
                    currency: "Euro",
                    icon: "flag-icon-it",
                },
                {
                    id: 2,
                    countryCode: "en",
                    country: "UK",
                    currency: "Pound Sterling",
                    icon: "flag-icon-gb",
                },
                {
                    id: 3,
                    countryCode: "us",
                    country: "USA",
                    currency: "Dollar",
                    icon: "flag-icon-us",
                },
            ]

            $scope.infoMenu = [
                {
                    type: 'void',
                    class: "col-md-3"
                },
                {
                    type: "emailsubscribe",
                    class: "col-md-3"
                },
                {
                    type: "login",
                    class: "col-md-3"
                },
                {
                    type: "registration",
                    class: "col-md-3"
                },
                // {
                //     type: 'description',
                //     text: '<h3>OUR UNIQUE FEATURES</h3>We do not pursue innovation for innovation\'s sake.<br>We have the ambition that our garments can stand the test of time.',
                //     class: "col-md-fraction-2-5"
                // },
                // {
                //     type: "social",
                //     class: "col-md-fraction-5"
                // }
            ]
            $scope.menu = [
                {
                    backgroundColor: 'rgba(0,0,0,0.95)',
                    color: 'white',
                    name: 'SHOP',
                    mainLink: "/#!/products",
                    submenu:[
                        {
                            type: 'categoryList',
                            name: 'bestseller',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Discovery Shell', href: '/#!/products'},
                                { name:'Gufo Windbreaker', href: '/#!/products'},
                                { name:'Denim Adventure', href: '/#!/products'},
                                { name:'Linen Adventure', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'jackets',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Discovery Shell', href: '/#!/products'},
                                { name:'Gufo Windbreaker', href: '/#!/products'},
                                { name:'Saddle Packable', href: '/#!/products'},
                                { name:'Lab Jacket', href: '/#!/products'},
                                { name:'Rainfrog', href: '/#!/products'},
                                { name:'Denim Adventure', href: '/#!/products'},
                                { name:'Linen Adventure', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'jersey & baselayer',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Kaido', href: '/#!/products'},
                                { name:'Okabe', href: '/#!/products'},
                                { name:'Wiki', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'pants & shorts',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Raku Bibshort', href: '/#!/products'},
                                { name:'Discovery Short', href: '/#!/products'},
                                { name:'Riding Denim', href: '/#!/products'},
                                { name:'Riding Chino', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'shirts & t-shirts',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Garage Shirt', href: '/#!/products'},
                                { name:'Oxford Shirt', href: '/#!/products'},
                                { name:'Logo T-shirt', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'Hats & Caps',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Winter Hat', href: '/#!/products'},
                                { name:'Bandana Cap', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'Shoes & Accessories',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Winter Boots', href: '/#!/products'},
                                { name:'Armwarmers', href: '/#!/products'},
                                { name:'Elastica Belt', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'Limited & Special edition',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'RHC Crit', href: '/#!/products'},
                                { name:'Paper Collection', href: '/#!/products'},
                                { name:'Born Again', href: '/#!/products'},
                            ]
                        },
                    ]
                },
                {
                    backgroundColor: '#656725',
                    color: 'white',
                    name: 'WHAT\'S NEW',
                    link: "/#!/about"
                },
                {
                    backgroundColor: '#656725',
                    color: 'white',
                    name: 'ABOUT',
                    link: "/#!/about"
                },
                // {
                //     backgroundColor: '#990000',
                //     color: 'white',
                //     name: 'FEATURES',
                //     submenu:[
                //         {
                //             type: 'description',
                //             text: '<h3>OUR UNIQUE FEATURES</h3>We do not pursue innovation for innovation\'s sake.<br>We have the ambition that our garments can stand the test of time.',
                //         },
                //         {
                //             type: 'categoryList'
                //         },
                //         {
                //             type: 'categoryList',
                //             icon: 'icon-icon_water_proof',
                //             name: 'Water Proof',
                //             links:[
                //                 { name:'Water Proof', href: '/#!/products'},
                //                 { name:'Discovery Shell', href: '/#!/products'},
                //                 { name:'Gufo Windbreaker', href: '/#!/products'},
                //                 { name:'Saddle Packable', href: '/#!/products'},
                //                 { name:'Lab Jacket', href: '/#!/products'},
                //                 { name:'Rainfrog', href: '/#!/products'},
                //                 { name:'Denim Adventure', href: '/#!/products'},
                //                 { name:'Linen Adventure', href: '/#!/products'},
                //             ]
                //         },
                //         {
                //             type: 'categoryList',
                //             icon: 'icon-icon_windproof',
                //             name: 'Wind Proof',
                //             links:[
                //                 { name:'Wind Proof', href: '/#!/products'},
                //                 { name:'Kaido', href: '/#!/products'},
                //                 { name:'Okabe', href: '/#!/products'},
                //                 { name:'Wiki', href: '/#!/products'},
                //             ]
                //         },
                //         {
                //             type: 'categoryList',
                //             icon: 'icon-icon_water_resistent',
                //             name: 'Water Resistant',
                //             links:[
                //                 { name:'Water Resistant', href: '/#!/products'},
                //                 { name:'Winter Hat', href: '/#!/products'},
                //                 { name:'Bandana Cup', href: '/#!/products'},
                //             ]
                //         },
                //         {
                //             type: 'categoryList',
                //             icon: 'icon-icon_dry_fast',
                //             name: 'Dry Fast',
                //             links:[
                //                 { name:'Dry Fast', href: '/#!/products'},
                //                 { name:'Winter Boots', href: '/#!/products'},
                //                 { name:'Armwarmers', href: '/#!/products'},
                //                 { name:'Elastica Belt', href: '/#!/products'},
                //             ]
                //         },
                //         {
                //             type: 'categoryList',
                //             icon: 'icon-icon_thermo_regolation',
                //             name: 'Thermo Regulation',
                //             links:[
                //                 { name:'Thermo Regulation', href: '/#!/products'},
                //                 { name:'RHC Crit', href: '/#!/products'},
                //                 { name:'Paper Collection', href: '/#!/products'},
                //                 { name:'Born Again', href: '/#!/products'},
                //             ]
                //         },
                //     ]
                // },
                {
                    // backgroundColor: '#656725',
                    backgroundColor: 'rgba(0,0,0,0.95)',
                    color: 'white',
                    name: 'STORIES',
                    mainLink: "/#!/stories",
                    submenu:[
                        {
                            type: 'description',
                            link: "/#!/instagram",
                            text: '<h3>#dressliveride</h3><p>Discover the most inspiring way to dress, live and ride around the world and be part of this journey.</p>',
                        },
                        {
                            type: 'social'
                        },
                        {
                            type: 'categoryList',
                            name: 'ambassador',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Hideto Suzuki', href: '/#!/products'},
                                { name:'Ale Gallo', href: '/#!/products'},
                                { name:'Recep Yesil', href: '/#!/products'},
                                { name:'David Millar', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'stories',
                            links:[
                                { name:'See All', href: '/#!/stories'},
                                { name:'Why we design', href: '/#!/products'},
                                { name:'Our Caps', href: '/#!/products'},
                                { name:'Our Shoes', href: '/#!/products'},
                                { name:'Our Jackets', href: '/#!/products'},
                                { name:'Our Founder', href: '/#!/products'},
                            ]
                        },
                    ]
                },

            ];
            
        	initialize();

        	function initialize(){
                commonData.breadcrumb = [];
                $scope.activeCurrency = $scope.currencies[0];

                cartService.fetchBasket()
                .catch(console.error);

                security.fetchAccount()
                .then(function(user){
                    if (user) $scope.user = user;

                    console.log(security.isAuthenticated());
                    console.log("adoiajsdoij")
                })

                colorModel.findAll();
                colorModel.bindAll({},$scope,"colors");
                sizeModel.findAll();
                sizeModel.bindAll({},$scope,"sizes");
        	}

            function register(){

                if (!utils.validateEmail(cartService.billing_address.email)) $scope.registerError = "Please enter a valid email address";
                else if (cartService.billing_address.password!=cartService.billing_address.confirmPassword) $scope.registerError = "Passwords don't match";
                else if (!cartService.billing_address.password) $scope.registerError = "Please insert a password";
                else cartService.saveBillingAddress(true)
                    .catch(function(err){
                        $scope.registerError = err;
                    })

            }

            function selectChange(link){
                window.location.href = link;
            }
            function openLink(link){
                window.location.href = link;
            }
            function setActiveCurrency(currency){
                if (currency){
                    $scope.activeCurrency = currency;
                }
            }

            function login(){
                security.login($scope.login.email,$scope.login.password)
                .catch(function(err){
                    $scope.login.error = err;
                })
            }
        }
})();