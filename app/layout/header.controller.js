(function(){
    angular
        .module('app')
        .controller('Header',Header);

        Header.$inject = ['$scope','commonData'];

        function Header($scope,commonData){

            $scope.commonData = commonData;
        	$scope.toggleMenu = toggleMenu;
            $scope.menuActive = {};
            $scope.menu = [
                {
                    backgroundColor: '#656725',
                    color: 'white',
                    name: '#dressliveride',
                    submenu:[
                        {
                            type: 'description',
                            text: '<h3>PEdAL ED BEGAN OUT OF A LOVE FOR CYCLING</h3>',
                        },
                        {
                            type: 'social'
                        },
                        {
                            type: 'categoryList',
                            name: 'ambassador',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'Hideto Suzuki', href: '/'},
                                { name:'Ale Gallo', href: '/'},
                                { name:'Recep Yesil', href: '/'},
                                { name:'David Millar', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'stories',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'Why we design', href: '/'},
                                { name:'Our Caps', href: '/'},
                                { name:'Our Shoes', href: '/'},
                                { name:'Our Jackets', href: '/'},
                                { name:'Our Founder', href: '/'},
                            ]
                        },
                    ]
                },
                {
                    backgroundColor: '#990000',
                    color: 'white',
                    name: 'FEATURES',
                    submenu:[
                        {
                            type: 'description',
                            text: '<h3>OUR UNIQUE FEATURES</h3>We do not pursue innovation for innovation\'s sake.<br>We have the ambition that our garments can stand the test of time.',
                        },
                        {
                            type: 'categoryList'
                        },
                        {
                            type: 'categoryList',
                            icon: 'icon-icon_water_proof',
                            name: '',
                            links:[
                                { name:'Water Proof', href: '/'},
                                { name:'Discovery Shell', href: '/'},
                                { name:'Gufo Windbreaker', href: '/'},
                                { name:'Saddle Packable', href: '/'},
                                { name:'Lab Jacket', href: '/'},
                                { name:'Rainfrog', href: '/'},
                                { name:'Denim Adventure', href: '/'},
                                { name:'Linen Adventure', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            icon: 'icon-icon_windproof',
                            name: '',
                            links:[
                                { name:'Wind Proof', href: '/'},
                                { name:'Kaido', href: '/'},
                                { name:'Okabe', href: '/'},
                                { name:'Wiki', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            icon: 'icon-icon_water_resistent',
                            name: '',
                            links:[
                                { name:'Water Resistant', href: '/'},
                                { name:'Winter Hat', href: '/'},
                                { name:'Bandana Cup', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            icon: 'icon-icon_dry_fast',
                            name: '',
                            links:[
                                { name:'Dry Fast', href: '/'},
                                { name:'Winter Boots', href: '/'},
                                { name:'Armwarmers', href: '/'},
                                { name:'Elastica Belt', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            icon: 'icon-icon_thermo_regolation',
                            name: '',
                            links:[
                                { name:'Thermo Regulation', href: '/'},
                                { name:'RHC Crit', href: '/'},
                                { name:'Paper Collection', href: '/'},
                                { name:'Born Again', href: '/'},
                            ]
                        },
                    ]
                },
                {
                    backgroundColor: 'black',
                    color: 'white',
                    name: 'SHOP',
                    submenu:[
                        {
                            type: 'categoryList',
                            name: 'bestseller',
                            links:[
                                { name:'See All', href: '/#!/products'},
                                { name:'Discovery Shell', href: '/'},
                                { name:'Gufo Windbreaker', href: '/'},
                                { name:'Denim Adventure', href: '/'},
                                { name:'Linen Adventure', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'jackets',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'Discovery Shell', href: '/'},
                                { name:'Gufo Windbreaker', href: '/'},
                                { name:'Saddle Packable', href: '/'},
                                { name:'Lab Jacket', href: '/'},
                                { name:'Rainfrog', href: '/'},
                                { name:'Denim Adventure', href: '/'},
                                { name:'Linen Adventure', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'jersey & baselayer',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'Kaido', href: '/'},
                                { name:'Okabe', href: '/'},
                                { name:'Wiki', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'pants & shorts',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'Raku Bibshort', href: '/'},
                                { name:'Discovery Short', href: '/'},
                                { name:'Riding Denim', href: '/'},
                                { name:'Riding Chino', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'shirts & t-shirts',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'Garage Shirt', href: '/'},
                                { name:'Oxford Shirt', href: '/'},
                                { name:'Logo T-shirt', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'Hats & Caps',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'Winter Hat', href: '/'},
                                { name:'Bandana Cap', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'Shoes & Accessories',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'Winter Boots', href: '/'},
                                { name:'Armwarmers', href: '/'},
                                { name:'Elastica Belt', href: '/'},
                            ]
                        },
                        {
                            type: 'categoryList',
                            name: 'Limited & Special edition',
                            links:[
                                { name:'See All', href: '/'},
                                { name:'RHC Crit', href: '/'},
                                { name:'Paper Collection', href: '/'},
                                { name:'Born Again', href: '/'},
                            ]
                        },
                    ]
                }
            ];
            
        	initialize();

        	function initialize(){

        	}
            function toggleMenu(menu){
            	// console.log('asd')
            	if (!!menu){
                   var visible = (($scope.menuActive.name!=menu.name) || (!commonData.header.menuVisible));
                   $scope.menuActive = menu;
                   commonData.header.menuVisible = visible;
                }
            }
        }
})();