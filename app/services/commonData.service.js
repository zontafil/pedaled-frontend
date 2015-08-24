(function(){
    angular
        .module('app')
        .factory('commonData',commonData);

        commonData.$inject = [];

        function commonData(){
            var service = {
                basket: [],
                viewPort: "MD",
                mobileMenuActive: false,
                activeImage: {
                    url: ""
                },
            	header:{
            		menuVisible: false,
                    shrinked: false
            	},
                customMessage: "Free standard delivery over 200 &euro;",
                products : [
                    {
                        id: 1,
                        images: [
                            '/content/images_api/products/01.png',
                            '/content/images_api/products/01b.png',
                            '/content/images_api/products/01c.jpeg',
                            '/content/images_api/products/01d.jpeg',
                            '/content/images_api/products/01e.jpeg',
                            '/content/images_api/products/01f.jpeg',
                            '/content/images_api/products/01g.jpeg',
                            // '/content/images_api/products/01h.jpeg',
                        ],
                        description:"Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocket.powje fjoiejfejfj ewoifjew foiew jfoiew jfoie jfoewif jewoifj ewofjew foiewj foiew jfoewijf ewoifj ewfoiewjf oiewf",
                        band:{
                            color: '#c1122f',
                            text: 'bundlesave 20%'
                        },
                        name: 'Kanaya',
                        type: 'waterproof jacket',
                        price: '270',
                        types:[1],
                        features:[
                            "Windproof, Lightweight & Capable",
                            // "Regular or Snug Fit",
                            // "Reflective Details",
                            "Made in Italy"
                        ],
                        material: "100% Polyamide Ultralight",
                        sizes: ["XS","S","M","L","XL","XXL"],
                        comment: "Free delivery on all orders over &euro; 75",
                        colors:[
                            {
                                name:'black',
                                value: 'black',
                                text: "white"
                            },
                            {
                                name:'white',
                                value: 'white',
                                text: "black"
                            },
                            {
                                name:'brown',
                                value: '#95481b',
                                text: "black"
                            },
                            {
                                name:'red',
                                value: '#990000',
                                text: "black"
                            },
                            {
                                name:'mil green',
                                value: '#656725',
                                text: "black"
                            },
                            {
                                name:'blue',
                                value: '#186790',
                                text: "black"
                            },
                        ]
                    },
                    {
                        images: ['/content/images_api/products/02.png',],
                    },
                    {
                        images: ['/content/images_api/products/03.png',],
                        band:{
                            color: '#5c623c',
                            text: 'bestseller'
                        }
                    },
                    {
                        images: ['/content/images_api/products/04.png'],
                    },
                    {
                        images: ['/content/images_api/products/05.png'],
                    },
                    {
                        images: ['/content/images_api/products/06.png',],
                        band:{
                            color: '#5c623c',
                            text: 'bestseller'
                        }
                    },
                    {
                        images: ['/content/images_api/products/07.png'],
                    },
                    {
                        images: ['/content/images_api/products/08.png'],
                    },
                ],
                types:[
                    {
                        id:1,
                        name: 'waterproof',
                        icon: 'icon-icon_water_proof'
                    },
                    {
                        id:2,
                        name: 'sweat control',
                        icon: 'icon-icon_sweat_control'
                    },
                    {
                        id:3,
                        name: 'dry fast',
                        icon: 'icon-icon_dry_fast'
                    },
                    {
                        id:4,
                        name: 'chain protection',
                        icon: 'icon-icon_chain_protaction'
                    },
                ],
                colors : [
                    {value: '#656725'},
                    {value: '#186790'},
                    {value: '#95481b'},
                    {value: '#656725'},
                    {value: '#186790'},
                    {value: '#95481b'},
                ],
                stories: [
                    {
                        id: 1,
                        title: 'Great Moments in Mustache history',
                        description: 'Worshipped in Shithia, banned in England. Learn mo history with our handy guide to the stache through the ages.',
                        image: '/content/images_api/stories/01.jpg',
                        authors: "Words by Jesse Donaldson<br>Photos by Greg Anderson",
                        text: "<p>The Handlebar. The Toothbrush. The Chevron. The Walrus. The Zapata. The Imperial. The Horseshow. Throush the centuries, there have been many names given to the tuft of hairy growth adorning a man's upper lip. It has been adored, reviled, ecnouraged, mandated, and even banned. It has been worn by celebrated physicists, international sex-symbols, and notorious dictators.</p><div class='row'><div class='col-md-4'><img src='/content/images_api/stories/photo1.jpg'></div><div class='col-md-4'><img src='/content/images_api/stories/photo2.jpg'></div><div class='col-md-4'><img src='/content/images_api/stories/photo3.jpg'></div><p>And thanks to Movember, the international charity which raises money and awerness for a variety of men's health issues, the oft-maligned mustache is enjoying a surge of popularity that hasn;t been seen since its heyday in the 1970s.</p><p>So, as you cultivate your ownm take a moment to get educated with our handy guide to great moments in mustache history - compiled with the help of Allan Peterkin, professor, physiscian, mustache historian, and author of One Thousand Mustaches,: A cultural History of the Mo.</p><div class='col-md-12'><img src='/content/images_api/stories/photo4.jpg'></div>"
                    },
                    {
                        id: 2,
                        title: 'Great Moments in Mustache history',
                        description: 'Worshipped in Shithia, banned in England. Learn mo history with our handy guide to the stache through the ages.',
                        image: '/content/images_api/stories/02.jpg'
                    },
                    {
                        id: 3,
                        title: 'Great Moments in Mustache history',
                        description: 'Worshipped in Shithia, banned in England. Learn mo history with our handy guide to the stache through the ages.',
                        image: '/content/images_api/stories/03.jpg'
                    },
                    {
                        id: 4,
                        title: 'Great Moments in Mustache history',
                        description: 'Worshipped in Shithia, banned in England. Learn mo history with our handy guide to the stache through the ages.',
                        image: '/content/images_api/stories/04.jpg'
                    },
                    {
                        id: 5,
                        title: 'Great Moments in Mustache history',
                        description: 'Worshipped in Shithia, banned in England. Learn mo history with our handy guide to the stache through the ages.',
                        image: '/content/images_api/stories/05.jpg'
                    },
                    {
                        id: 6,
                        title: 'Great Moments in Mustache history',
                        description: 'Worshipped in Shithia, banned in England. Learn mo history with our handy guide to the stache through the ages.',
                        image: '/content/images_api/stories/06.jpg'
                    },
                ]
            };

            return service;
        }
})();