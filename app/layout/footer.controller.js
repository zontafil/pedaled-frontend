(function(){
    angular
        .module('app')
        .controller('Footer',Footer);

        Footer.$inject = ['$scope'];

        function Footer($scope){

        	$scope.footerColumnClasses = "col-md-fraction-8 col-xs-12";
        	$scope.footerColumns = getFooterColumns();

        	function getFooterColumns(){
        		return [
					{
						title: "by category",
						items:[
							{	
								name: "New Arrivals",
								link:"",
							},
							{		
								name: "Hats & Caps",
								link:"",
							},
							{		
								name: "Gloves",
								link:"",
							},
							{		
								name: "Shirts & T-shirts",
								link:"",
							},
							{		
								name: "Shirts & Trousers",
								link:"",
							},
							{		
								name: "Jersey & Layers",
								link:"",
							},
						]

					},	
					{	
						title: "by collection",
						items:[
							{	
								name: "Hideto's Wardrobe",
								link:"",
							},
							{		
								name: "World & City Exploring",
								link:"",
							},
							{		
								name: "Sportive Riding",
								link:"",
							},
						]
					},	
					{	
						title: "by weather",
						items:[
							{	
								name: "Sunshine",
								link:"",
							},
							{		
								name: "Raining",
								link:"",
							},
							{		
								name: "Cold",
								link:"",
							},
							{		
								name: "Humid",
								link:"",
							},
							{		
								name: "Windy",
								link:"",
							},
						]
					},	
					{	
						title: "Store Finder",
						items:[

						]
					},	
					{	
						title: "Social Channels",
						items:[
							{	
								name: "Facebook",
								link:"",
							},
							{		
								name: "Twitter",
								link:"",
							},
							{		
								name: "Linkedin",
								link:"",
							},
							{		
								name: "Pinterest",
								link:"",
							},
							{		
								name: "Google+",
								link:"",
							},
							{		
								name: "Tumblr",
								link:"",
							},
							{
								name: "Instagram",
								link: ""
							},
							{
								name: "Flickr",
								link: ""
							},
						]
					},	
					{	
						title: "customer service",
						items:[
							{	
								name: "Ordering & Payment",
								link:"",
							},
							{		
								name: "Shippinh & Returns",
								link:"",
							},
							{		
								name: "Sizing Guide",
								link:"",
							},
							{		
								name: "Retail Partners",
								link:"",
							},
							{		
								name: "FAQ",
								link:"",
							},
							{		
								name: "Industry Purchase",
								link:"",
							},
							{		
								name: "Order Tracking",
								link:"",
							},
							{		
								name: "About Us",
								link:"",
							},
							{		
								name: "Work at PEdAL ED",
								link:"",
							},
						]
					}
        		]
        	}  //footer columns end


        }
})();


