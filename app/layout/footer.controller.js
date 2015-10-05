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
							{	
								name: "New Arrivals",
								href:"/#!/products",
							},
							{		
								name: "Jerseys",
								href:"",
							},
							{		
								name: "Jackets",
								href:"",
							},
							{		
								name: "Bottoms",
								href:"",
							},
							{		
								name: "Shoes & Accessories",
								href:"",
							},
							{		
								name: "Bundles",
								href:"",
							},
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


