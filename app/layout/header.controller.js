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
            "sizeModel",
            "$timeout",
            "categoryModel"
        ];

        function Header($scope,commonData,$location,utils,cartService,security, HeaderService,colorModel,sizeModel, $timeout,categoryModel){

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
            $scope.stores = [];
            $scope.activeStore = {};
            $scope.loggingIn = false;
            $scope.registering = false;

            //methods
            $scope.toggleMenu = HeaderService.toggleMenu;
            $scope.login = cartService.login;
            $scope.selectChange = selectChange;
            $scope.toggleInfoMenu = HeaderService.toggleInfoMenu;
            $scope.register = register;
            $scope.openLink = openLink;
            $scope.login = login;
            $scope.search = search;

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
                    type: "registration",
                    class: "col-md-3"
                },
                {
                    type: "login",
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
                    name: 'Shop',
                    mainLink: "/#!/products",
                    submenu:[
                        // {
                        //     type: 'categoryList',
                        //     // name: 'new arrivals',
                        //     name: '',
                        //     links:[
                        //     ]
                        // },
                        {
                            type: 'categoryList',
                            // name: 'new arrivals',
                            name: '',
                            links:[
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'New arrivals',
                            href: "/#!/newarrivals",
                            links:[
                                { name:'Kaido jersey long sleeve', href: '/#!/products/kaido jersey long'},
                                { name:'Kaze access vest', href: '/#!/products/kaze access vest'},
                                { name:'Daikann winter bibshort', href: '/#!/products/daikann winter bibshort'},
                                { name:'Ultralight baselayer', href: '/#!/products/ultralight baselayer'},
                                { name:'See All', href: '/#!/newarrivals'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'Shop by categories ',
                            href: "/#!/products",
                            links:[
                                { name:'Jerseys & baselayers', href: '/#!/category/Jerseys & Baselayers'},
                                { name:'Bib shorts', href: '/#!/category/Bib%20Shorts'},
                                { name:'Jackets', href: '/#!/category/Jackets'},
                                { name:'Tops & T-shirts', href: '/#!/category/Tops%20&%20T-Shirts'},
                                { name:'Trousers & Shorts', href: '/#!/category/Trousers%20&%20Shorts'},
                                { name:'Accessories & Shoes ', href: '/#!/category/Accessories%20&%20Shoes'},
                                // { name:'See All', href: '/#!/products'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'Limited & special edition',
                            href: "/#!/limited",
                            links:[
                                { name:'Transcontinental', href: '/#!/products/transcontinetal cap 2015'},
                                { name:'RHC Crit', href: '/#!/products'},
                                { name:'Retro Wool Polo', href: '/#!/products'},
                                { name:'CMWC belt', href: '/#!/products'},
                                { name:'See All', href: '/#!/limited', class: "bold"},
                            ]
                        },
                        {
                            type: 'shopAll'
                        }
                    ]
                },
                {
                    backgroundColor: '#656725',
                    color: 'white',
                    name: 'What\'s new',
                    link: "/#!/newarrivals",
                    mobileLink: "/#!/newarrivals"
                },
                {
                    backgroundColor: '#656725',
                    color: 'white',
                    name: 'About',
                    link: "/#!/about",
                    mobileLink: "/#!/about"
                },
                {
                    // backgroundColor: '#656725',
                    backgroundColor: 'rgba(0,0,0,0.95)',
                    color: 'white',
                    name: 'Stories',
                    mainLink: "/#!/stories",
                    mobileLink: "/#!/stories",
                    submenu:[
                        {
                            type: 'description',
                            link: "",
                            text: '',
                        },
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
                            name: 'Stories',
                            links:[
                                { name:'See All', href: '/#!/stories'},
                                { name:'Australia Great Ocean Road', href: '/#!/stories/13'},
                                { name:'From Japan To The World', href: '/#!/stories/1'},
                                { name:'Artcrank', href: '/#!/stories/2'},
                                { name:'Castaway On A Bicycle', href: '/#!/stories/3'},
                                { name:'CMWC 2015', href: '/#!/stories/4'}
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
                .then(function(){
                    // var categories = categoryModel.getAll();
                    // categories.forEach(function(category){
                    //     category.loadProducts(); //reload products from category... for some reasons, fetchBasket() overwrites categories in data store
                    // })
                })
                .catch(console.error);

                security.fetchAccount()
                .then(function(user){
                    if (user) $scope.user = user;
                })

                colorModel.findAll();
                colorModel.bindAll({},$scope,"colors");
                sizeModel.findAll();
                sizeModel.bindAll({},$scope,"sizes");

                cartService.fetchStores()
                .then(function(stores){
                    $scope.stores = stores;
                })
        	}

            function register(){

                //remove additional billing_address parameters (they may be filled from previous sessions)
                cartService.billing_address.city = null;
                cartService.billing_address.company = null;
                cartService.billing_address.country_id = null;
                cartService.billing_address.middlename = null;
                cartService.billing_address.postcode = null;
                cartService.billing_address.prefix = null;
                cartService.billing_address.region = null;
                cartService.billing_address.region_id = null;
                cartService.billing_address.street = null;
                cartService.billing_address.suffix = null;
                cartService.billing_address.taxvat = null;
                cartService.billing_address.telephone = null;
                cartService.default_billing_address = null;

                if (!utils.validateEmail(cartService.billing_address.email)) setValidationError("Please enter a valid email address","registerError");
                else if (cartService.billing_address.password!=cartService.billing_address.confirmPassword) setValidationError("Passwords don't match","registerError");
                else if (!cartService.billing_address.password) setValidationError("Please insert a password","registerError");
                else {
                    $scope.registering = true;
                    cartService.saveBillingAddress(true)
                        .then(function(){
                            $scope.registering = false;
                        })
                        .then(function(){
                            return cartService.saveBillingAddress();
                        })
                        .catch(function(err){
                            $scope.registering = false;
                            setValidationError(err,"registerError");
                        })
                }

            }

            function selectChange(link){
                window.location.href = link;
            }
            function openLink(link){
                window.location.href = link;
            }

            function login(){
                $scope.loggingIn = true;
                security.login($scope.login.email,$scope.login.password)
                .then(function(){
                    return cartService.fetchState({bypassCache:true});
                })
                .then(function(){
                    cartService.populateCart();
                })
                .then(function(){
                    $scope.loggingIn = false;
                })
                .catch(function(err){
                    $scope.loggingIn = false;
                    $scope.login.error = err;
                })
            }

            function setValidationError(err,scopeObj){
                if ((err) && (scopeObj)){
                    $scope[scopeObj] = err;
                    $timeout(function(){
                        $scope[scopeObj] = null;
                    },5000);
                }
            }

            function search(searchText){
                // redirect to products page with text filter
                if (searchText){
                    commonData.productsSearchText = searchText;
                    window.location.href = "/#!/products/s";
                }
            }

        }
})();