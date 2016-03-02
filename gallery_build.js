// {
//     small: "/content/images_api/stories_new/GOR/small/TCR1-G-001.jpg_small.jpg",
//     big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-001.jpg_big.jpg",
//     id: 0
// },


var images = ["158C0199.jpg","158C0226.jpg","158C0253.jpg","158C0271.jpg","158C0496.jpg","158C0629.jpg","158C0666.jpg","158C0817.jpg","158C0854.jpg","158C0877.jpg","158C0908.jpg","158C0909.jpg","158C1103.jpg","158C1137.jpg","158C1161.jpg","158C4692.jpg","158C4694.jpg","158C4750.jpg","158C4804.jpg","158C4971.jpg","158C5013.jpg","158C5028.jpg","158C5060.jpg","158C5117.jpg","158C5126.jpg","158C5164.jpg","158C5197.jpg","158C5446.jpg","158C5488.jpg","158C5500.jpg","158C5606.jpg","158C5622.jpg","158C5791.jpg","158C5895.jpg","158C5900.jpg","158C5937.jpg","158C6029.jpg","158C6078.jpg","158C6134.jpg","158C6155.jpg","158C6271.jpg","158C6291.jpg","158C6338.jpg","158C6440.jpg","158C6499.jpg","158C6511.jpg","158C6515.jpg","158C6651.jpg","158C6848.jpg","158C6914.jpg","158C6941.jpg","158C6969.jpg","158C7333.jpg","158C9057.jpg","158C9068.jpg","158C9106.jpg","158C9409 2.jpg","158C9409.jpg","158C9416.jpg","158C9436.jpg","158C9526.jpg","158C9623.jpg","158C9648.jpg","158C9732.jpg","158C9749.jpg"];

images.forEach(function(image,i){
	console.log('{');
	console.log('    small: "/content/images_api/stories_new/GOR/small/'+image+'",');
	console.log('    big: "/content/images_api/stories_new/GOR/big/'+image+'",');
	console.log('    id: '+i);
	console.log('},');
})
