(function(){
	angular
		.module('app')
		.controller('Instagram',Instagram);

		Instagram.$inject = ['$scope'];

		function Instagram($scope){
			$scope.photos = [
				{
					image: "/content/images/instagram/1.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/2.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/3.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/4.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/5.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/6.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/7.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/1.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/2.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/3.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/4.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/5.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/6.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/7.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/1.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
				{
					image: "/content/images/instagram/2.jpg",
					description: "<p>#dressliveride is more than an Hashtag</p><p>This place shows how we and our friends interpretate this idea</p>"
				},
			]
		}
})();