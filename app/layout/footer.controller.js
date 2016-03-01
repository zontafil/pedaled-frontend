(function(){
    angular
        .module('app')
        .controller('Footer',Footer);

        Footer.$inject = ['$scope',"$rootScope"];

        function Footer($scope,$rootScope){

        	$scope.footerColumnClasses = "col-md-2 col-xs-12 col-sm-fraction-1-5";
        	

        	$scope.$watch(function() {
                  return $rootScope.language;
                }, function() {
                    if($rootScope.language){
                    	$scope.footerColumns = getFooterColumnsList()[$rootScope.language];
                    }
                }, true);

        	$scope.selectChange = selectChange;

        	function selectChange(link){
        		if (link) window.location.href = link;
        	}

        	function getFooterColumnsList(){
        		return {"en":[
					{
						title: "by category",
						items:[
							{ name:'Jerseys & baselayers', href: '/#!/category/Jerseys & Baselayers'},
							{ name:'Bib shorts', href: '/#!/category/Bib%20Shorts'},
							{ name:'Jackets', href: '/#!/category/Jackets'},
							{ name:'Tops & T-shirts', href: '/#!/category/Tops%20&%20T-Shirts'},
							{ name:'Trousers & Shorts', href: '/#!/category/Trousers%20&%20Shorts'},
							{ name:'Accessories & Shoes ', href: '/#!/category/Accessories%20&%20Shoes'},
						]

					},	
					{	
						title: "customer service",
						items:[
							{	
								name: "Ordering & Payment",
								href:"/#!/faq#payment",
							},
							{		
								name: "Shipping",
								href:"/#!/faq#shipping",
							},
							{		
								name: "Returns",
								href:"/#!/faq#returns",
							},
							{		
								name: "Refund & Exchange",
								href:"/#!/faq",
							},
							{		
								name: "FAQ",
								href:"/#!/faq",
							}
						]
					},
					{	
						title: "PEdALED",
						items:[
							{
								name: "About us",
								href: "/#!/about"
							},
							{
								name: "#dressliveride",
								href: "/#!/instagram"
							}
						]
					},	
					{	
						title: "Social Channels",
						items:[
							{	
								name: "Facebook",
								href:"https://www.facebook.com/PEDALED",
								target: "_blank"
							},
							{
								name: "Instagram",
								href: "https://instagram.com/pedaledjapan/",
								target: "_blank"
							},
							{		
								name: "Twitter",
								href:"https://twitter.com/PEdALEDjapan",
								target: "_blank"
							},
							{		
								name: "Pinterest",
								href:"https://it.pinterest.com/pedaled/",
								target: "_blank"
							},
							{		
								name: "Tumblr",
								href:"http://pedaled-japan.tumblr.com/",
								target: "_blank"
							}
						]
					},	
        		],
        		"de":[
					{
						title: "Per Kategorien",
						items:[
							{ name:'Jerseys & 1.Schichten', href: '/#!/category/Jerseys & Baselayers'},
							{ name:'Trägershorts', href: '/#!/category/Bib%20Shorts'},
							{ name:'Jacken', href: '/#!/category/Jackets'},
							{ name:'Tops & T-shirts', href: '/#!/category/Tops%20&%20T-Shirts'},
							{ name:'Hosen & Shorts', href: '/#!/category/Trousers%20&%20Shorts'},
							{ name:'Accessoires & Schuhe', href: '/#!/category/Accessories%20&%20Shoes'},
						]

					},	
					{	
						title: "Kundenservice",
						items:[
							{	
								name: "Bestellen & Bezahlen",
								href:"/#!/faq#payment",
							},
							{		
								name: "Versand",
								href:"/#!/faq#shipping",
							},
							{		
								name: "Rückgabe",
								href:"/#!/faq#returns",
							},
							{		
								name: "Erstattung & Umtausch",
								href:"/#!/faq",
							},
							{		
								name: "FAQ",
								href:"/#!/faq",
							}
						]
					},
					{	
						title: "PEdALED",
						items:[
							{
								name: "Über uns",
								href: "/#!/about"
							},
							{
								name: "#dressliveride",
								href: "/#!/instagram"
							}
						]
					},	
					{	
						title: "Social Media Kanäle",
						items:[
							{	
								name: "Facebook",
								href:"https://www.facebook.com/PEDALED",
								target: "_blank"
							},
							{
								name: "Instagram",
								href: "https://instagram.com/pedaledjapan/",
								target: "_blank"
							},
							{		
								name: "Twitter",
								href:"https://twitter.com/PEdALEDjapan",
								target: "_blank"
							},
							{		
								name: "Pinterest",
								href:"https://it.pinterest.com/pedaled/",
								target: "_blank"
							},
							{		
								name: "Tumblr",
								href:"http://pedaled-japan.tumblr.com/",
								target: "_blank"
							}
						]
					},	
        		],
        		"jp":[
					{
						title: "カテゴリー別",
						items:[
							{ name:'ジャージ & ベースレイヤー', href: '/#!/category/Jerseys & Baselayers'},
							{ name:'ビブショーツ', href: '/#!/category/Bib%20Shorts'},
							{ name:'ジャケット', href: '/#!/category/Jackets'},
							{ name:'トップス & Tシャツ', href: '/#!/category/Tops%20&%20T-Shirts'},
							{ name:'トラウザー & ショーツ', href: '/#!/category/Trousers%20&%20Shorts'},
							{ name:'アクセサリー & シューズ', href: '/#!/category/Accessories%20&%20Shoes'},
						]

					},	
					{	
						title: "お客様サービス",
						items:[
							{	
								name: "注文と支払",
								href:"/#!/faq#payment",
							},
							{		
								name: "発送",
								href:"/#!/faq#shipping",
							},
							{		
								name: "返品",
								href:"/#!/faq#returns",
							},
							{		
								name: "払い戻しと交換",
								href:"/#!/faq",
							},
							{		
								name: "よくある質問集",
								href:"/#!/faq",
							}
						]
					},
					{	
						title: "PEdALED",
						items:[
							{
								name: "我々について",
								href: "/#!/about"
							},
							{
								name: "#dressliveride",
								href: "/#!/instagram"
							}
						]
					},	
					{	
						title: "ソーシャル チャンネル",
						items:[
							{	
								name: "Facebook",
								href:"https://www.facebook.com/PEDALED",
								target: "_blank"
							},
							{
								name: "Instagram",
								href: "https://instagram.com/pedaledjapan/",
								target: "_blank"
							},
							{		
								name: "Twitter",
								href:"https://twitter.com/PEdALEDjapan",
								target: "_blank"
							},
							{		
								name: "Pinterest",
								href:"https://it.pinterest.com/pedaled/",
								target: "_blank"
							},
							{		
								name: "Tumblr",
								href:"http://pedaled-japan.tumblr.com/",
								target: "_blank"
							}
						]
					},	
        		]}
        	}  //footer columns end


        }
})();


