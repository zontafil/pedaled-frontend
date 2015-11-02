(function(){
    angular
        .module('app')
        .controller('Footer',Footer);

        Footer.$inject = ['$scope'];

        function Footer($scope){

        	$scope.footerColumnClasses = "col-md-2 col-xs-12";
        	$scope.footerColumns = getFooterColumns();
        	$scope.selectChange = selectChange;

        	function selectChange(link){
        		if (link) window.location.href = link;
        	}

        	function getFooterColumns(){
        		return [
					{
						title: "by category",
						items:[
							{ name:'Jerseys & baselayers', href: '/#!/products'},
							{ name:'Bib shorts', href: '/#!/products'},
							{ name:'Jackets', href: '/#!/products'},
							{ name:'Tops & T-shirts', href: '/#!/products'},
							{ name:'Trousers & Shorts', href: '/#!/products'},
							{ name:'Accessories & Shoes ', href: '/#!/products'},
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
							},
							{
								name: "Stockist",
								href: "/#!/faq"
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
        		]
        	}  //footer columns end


        }
})();


