(function(){
    angular
        .module('app')
        .factory('commonData',commonData);

        commonData.$inject = [];

        function commonData(){
            var service = {
                viewPort: "MD",
                mobileMenuActive: false,
                activeImage: {
                    url: ""
                },
            	header:{
            		menuVisible: false,
                    shrinked: false
            	},
                customMessage: "Free shipping",
                stories: getStories(),
                // customMessage: "Free standard delivery over 200 &euro;",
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
                countryCodes: [
                    {country_id: "AF", name: "Afghanistan"},
                    {country_id: "AL", name: "Albania"},
                    {country_id: "DZ", name: "Algeria"},
                    {country_id: "AS", name: "American Samoa"},
                    {country_id: "AD", name: "Andorra"},
                    {country_id: "AO", name: "Angola"},
                    {country_id: "AI", name: "Anguilla"},
                    {country_id: "AQ", name: "Antarctica"},
                    {country_id: "AG", name: "Antigua and Barbuda"},
                    {country_id: "AR", name: "Argentina"},
                    {country_id: "AM", name: "Armenia"},
                    {country_id: "AW", name: "Aruba"},
                    {country_id: "AU", name: "Australia"},
                    {country_id: "AT", name: "Austria"},
                    {country_id: "AZ", name: "Azerbaijan"},
                    {country_id: "BS", name: "Bahamas"},
                    {country_id: "BH", name: "Bahrain"},
                    {country_id: "BD", name: "Bangladesh"},
                    {country_id: "BB", name: "Barbados"},
                    {country_id: "BY", name: "Belarus"},
                    {country_id: "BE", name: "Belgium"},
                    {country_id: "BZ", name: "Belize"},
                    {country_id: "BJ", name: "Benin"},
                    {country_id: "BM", name: "Bermuda"},
                    {country_id: "BT", name: "Bhutan"},
                    {country_id: "BO", name: "Bolivia"},
                    {country_id: "BA", name: "Bosnia and Herzegovina"},
                    {country_id: "BW", name: "Botswana"},
                    {country_id: "BV", name: "Bouvet Island"},
                    {country_id: "BR", name: "Brazil"},
                    {country_id: "IO", name: "British Indian Ocean Territory"},
                    {country_id: "VG", name: "British Virgin Islands"},
                    {country_id: "BN", name: "Brunei"},
                    {country_id: "BG", name: "Bulgaria"},
                    {country_id: "BF", name: "Burkina Faso"},
                    {country_id: "BI", name: "Burundi"},
                    {country_id: "KH", name: "Cambodia"},
                    {country_id: "CM", name: "Cameroon"},
                    {country_id: "CA", name: "Canada"},
                    {country_id: "CV", name: "Cape Verde"},
                    {country_id: "KY", name: "Cayman Islands"},
                    {country_id: "CF", name: "Central African Republic"},
                    {country_id: "TD", name: "Chad"},
                    {country_id: "CL", name: "Chile"},
                    {country_id: "CN", name: "China"},
                    {country_id: "CX", name: "Christmas Island"},
                    {country_id: "CC", name: "Cocos [Keeling] Islands"},
                    {country_id: "CO", name: "Colombia"},
                    {country_id: "KM", name: "Comoros"},
                    {country_id: "CG", name: "Congo - Brazzaville"},
                    {country_id: "CD", name: "Congo - Kinshasa"},
                    {country_id: "CK", name: "Cook Islands"},
                    {country_id: "CR", name: "Costa Rica"},
                    {country_id: "HR", name: "Croatia"},
                    {country_id: "CU", name: "Cuba"},
                    {country_id: "CY", name: "Cyprus"},
                    {country_id: "CZ", name: "Czech Republic"},
                    {country_id: "CI", name: "Côte d’Ivoire"},
                    {country_id: "DK", name: "Denmark"},
                    {country_id: "DJ", name: "Djibouti"},
                    {country_id: "DM", name: "Dominica"},
                    {country_id: "DO", name: "Dominican Republic"},
                    {country_id: "EC", name: "Ecuador"},
                    {country_id: "EG", name: "Egypt"},
                    {country_id: "SV", name: "El Salvador"},
                    {country_id: "GQ", name: "Equatorial Guinea"},
                    {country_id: "ER", name: "Eritrea"},
                    {country_id: "EE", name: "Estonia"},
                    {country_id: "ET", name: "Ethiopia"},
                    {country_id: "FK", name: "Falkland Islands"},
                    {country_id: "FO", name: "Faroe Islands"},
                    {country_id: "FJ", name: "Fiji"},
                    {country_id: "FI", name: "Finland"},
                    {country_id: "FR", name: "France"},
                    {country_id: "GF", name: "French Guiana"},
                    {country_id: "PF", name: "French Polynesia"},
                    {country_id: "TF", name: "French Southern Territories"},
                    {country_id: "GA", name: "Gabon"},
                    {country_id: "GM", name: "Gambia"},
                    {country_id: "GE", name: "Georgia"},
                    {country_id: "DE", name: "Germany"},
                    {country_id: "GH", name: "Ghana"},
                    {country_id: "GI", name: "Gibraltar"},
                    {country_id: "GR", name: "Greece"},
                    {country_id: "GL", name: "Greenland"},
                    {country_id: "GD", name: "Grenada"},
                    {country_id: "GP", name: "Guadeloupe"},
                    {country_id: "GU", name: "Guam"},
                    {country_id: "GT", name: "Guatemala"},
                    {country_id: "GG", name: "Guernsey"},
                    {country_id: "GN", name: "Guinea"},
                    {country_id: "GW", name: "Guinea-Bissau"},
                    {country_id: "GY", name: "Guyana"},
                    {country_id: "HT", name: "Haiti"},
                    {country_id: "HM", name: "Heard Island and McDonald Islands"},
                    {country_id: "HN", name: "Honduras"},
                    {country_id: "HK", name: "Hong Kong SAR China"},
                    {country_id: "HU", name: "Hungary"},
                    {country_id: "IS", name: "Iceland"},
                    {country_id: "IN", name: "India"},
                    {country_id: "ID", name: "Indonesia"},
                    {country_id: "IR", name: "Iran"},
                    {country_id: "IQ", name: "Iraq"},
                    {country_id: "IE", name: "Ireland"},
                    {country_id: "IM", name: "Isle of Man"},
                    {country_id: "IL", name: "Israel"},
                    {country_id: "IT", name: "Italy"},
                    {country_id: "JM", name: "Jamaica"},
                    {country_id: "JP", name: "Japan"},
                    {country_id: "JE", name: "Jersey"},
                    {country_id: "JO", name: "Jordan"},
                    {country_id: "KZ", name: "Kazakhstan"},
                    {country_id: "KE", name: "Kenya"},
                    {country_id: "KI", name: "Kiribati"},
                    {country_id: "KW", name: "Kuwait"},
                    {country_id: "KG", name: "Kyrgyzstan"},
                    {country_id: "LA", name: "Laos"},
                    {country_id: "LV", name: "Latvia"},
                    {country_id: "LB", name: "Lebanon"},
                    {country_id: "LS", name: "Lesotho"},
                    {country_id: "LR", name: "Liberia"},
                    {country_id: "LY", name: "Libya"},
                    {country_id: "LI", name: "Liechtenstein"},
                    {country_id: "LT", name: "Lithuania"},
                    {country_id: "LU", name: "Luxembourg"},
                    {country_id: "MO", name: "Macau SAR China"},
                    {country_id: "MK", name: "Macedonia"},
                    {country_id: "MG", name: "Madagascar"},
                    {country_id: "MW", name: "Malawi"},
                    {country_id: "MY", name: "Malaysia"},
                    {country_id: "MV", name: "Maldives"},
                    {country_id: "ML", name: "Mali"},
                    {country_id: "MT", name: "Malta"},
                    {country_id: "MH", name: "Marshall Islands"},
                    {country_id: "MQ", name: "Martinique"},
                    {country_id: "MR", name: "Mauritania"},
                    {country_id: "MU", name: "Mauritius"},
                    {country_id: "YT", name: "Mayotte"},
                    {country_id: "MX", name: "Mexico"},
                    {country_id: "FM", name: "Micronesia"},
                    {country_id: "MD", name: "Moldova"},
                    {country_id: "MC", name: "Monaco"},
                    {country_id: "MN", name: "Mongolia"},
                    {country_id: "ME", name: "Montenegro"},
                    {country_id: "MS", name: "Montserrat"},
                    {country_id: "MA", name: "Morocco"},
                    {country_id: "MZ", name: "Mozambique"},
                    {country_id: "MM", name: "Myanmar [Burma]"},
                    {country_id: "NA", name: "Namibia"},
                    {country_id: "NR", name: "Nauru"},
                    {country_id: "NP", name: "Nepal"},
                    {country_id: "NL", name: "Netherlands"},
                    {country_id: "AN", name: "Netherlands Antilles"},
                    {country_id: "NC", name: "New Caledonia"},
                    {country_id: "NZ", name: "New Zealand"},
                    {country_id: "NI", name: "Nicaragua"},
                    {country_id: "NE", name: "Niger"},
                    {country_id: "NG", name: "Nigeria"},
                    {country_id: "NU", name: "Niue"},
                    {country_id: "NF", name: "Norfolk Island"},
                    {country_id: "KP", name: "North Korea"},
                    {country_id: "MP", name: "Northern Mariana Islands"},
                    {country_id: "NO", name: "Norway"},
                    {country_id: "OM", name: "Oman"},
                    {country_id: "PK", name: "Pakistan"},
                    {country_id: "PW", name: "Palau"},
                    {country_id: "PS", name: "Palestinian Territories"},
                    {country_id: "PA", name: "Panama"},
                    {country_id: "PG", name: "Papua New Guinea"},
                    {country_id: "PY", name: "Paraguay"},
                    {country_id: "PE", name: "Peru"},
                    {country_id: "PH", name: "Philippines"},
                    {country_id: "PN", name: "Pitcairn Islands"},
                    {country_id: "PL", name: "Poland"},
                    {country_id: "PT", name: "Portugal"},
                    {country_id: "PR", name: "Puerto Rico"},
                    {country_id: "QA", name: "Qatar"},
                    {country_id: "RO", name: "Romania"},
                    {country_id: "RU", name: "Russia"},
                    {country_id: "RW", name: "Rwanda"},
                    {country_id: "RE", name: "Réunion"},
                    {country_id: "BL", name: "Saint Barthélemy"},
                    {country_id: "SH", name: "Saint Helena"},
                    {country_id: "KN", name: "Saint Kitts and Nevis"},
                    {country_id: "LC", name: "Saint Lucia"},
                    {country_id: "MF", name: "Saint Martin"},
                    {country_id: "PM", name: "Saint Pierre and Miquelon"},
                    {country_id: "VC", name: "Saint Vincent and the Grenadines"},
                    {country_id: "WS", name: "Samoa"},
                    {country_id: "SM", name: "San Marino"},
                    {country_id: "SA", name: "Saudi Arabia"},
                    {country_id: "SN", name: "Senegal"},
                    {country_id: "RS", name: "Serbia"},
                    {country_id: "SC", name: "Seychelles"},
                    {country_id: "SL", name: "Sierra Leone"},
                    {country_id: "SG", name: "Singapore"},
                    {country_id: "SK", name: "Slovakia"},
                    {country_id: "SI", name: "Slovenia"},
                    {country_id: "SB", name: "Solomon Islands"},
                    {country_id: "SO", name: "Somalia"},
                    {country_id: "ZA", name: "South Africa"},
                    {country_id: "GS", name: "South Georgia and the South Sandwich Islands"},
                    {country_id: "KR", name: "South Korea"},
                    {country_id: "ES", name: "Spain"},
                    {country_id: "LK", name: "Sri Lanka"},
                    {country_id: "SD", name: "Sudan"},
                    {country_id: "SR", name: "Suriname"},
                    {country_id: "SJ", name: "Svalbard and Jan Mayen"},
                    {country_id: "SZ", name: "Swaziland"},
                    {country_id: "SE", name: "Sweden"},
                    {country_id: "CH", name: "Switzerland"},
                    {country_id: "SY", name: "Syria"},
                    {country_id: "ST", name: "São Tomé and Príncipe"},
                    {country_id: "TW", name: "Taiwan"},
                    {country_id: "TJ", name: "Tajikistan"},
                    {country_id: "TZ", name: "Tanzania"},
                    {country_id: "TH", name: "Thailand"},
                    {country_id: "TL", name: "Timor-Leste"},
                    {country_id: "TG", name: "Togo"},
                    {country_id: "TK", name: "Tokelau"},
                    {country_id: "TO", name: "Tonga"},
                    {country_id: "TT", name: "Trinidad and Tobago"},
                    {country_id: "TN", name: "Tunisia"},
                    {country_id: "TR", name: "Turkey"},
                    {country_id: "TM", name: "Turkmenistan"},
                    {country_id: "TC", name: "Turks and Caicos Islands"},
                    {country_id: "TV", name: "Tuvalu"},
                    {country_id: "UM", name: "U.S. Minor Outlying Islands"},
                    {country_id: "VI", name: "U.S. Virgin Islands"},
                    {country_id: "UG", name: "Uganda"},
                    {country_id: "UA", name: "Ukraine"},
                    {country_id: "AE", name: "United Arab Emirates"},
                    {country_id: "GB", name: "United Kingdom"},
                    {country_id: "US", name: "United States"},
                    {country_id: "UY", name: "Uruguay"},
                    {country_id: "UZ", name: "Uzbekistan"},
                    {country_id: "VU", name: "Vanuatu"},
                    {country_id: "VA", name: "Vatican City"},
                    {country_id: "VE", name: "Venezuela"},
                    {country_id: "VN", name: "Vietnam"},
                    {country_id: "WF", name: "Wallis and Futuna"},
                    {country_id: "EH", name: "Western Sahara"},
                    {country_id: "YE", name: "Yemen"},
                    {country_id: "ZM", name: "Zambia"},
                    {country_id: "ZW", name: "Zimbabwe"},
                    {country_id: "AX", name: "Åland Islands"},
                ]  
            };

            return service;

            function getStories(){
                var items = [
                    {
                        id: 1,
                        title: 'FROM JAPAN TO THE WORLD',
                        description: 'In 2007, Hideto Suzuki left the high-paced Japanese fashion world to create beautiful and functional apparel...',
                        image: '/content/images_api/stories_new/ABOUT HIDETO/big/HIDETO-B-001.jpg_small.jpg',
                        authors: "Words by PEdAL ED<br>Photos by Ryotaraw Taniguchi  / Poci",
                        text: '<p>In 2007, Hideto Suzuki left the high-paced Japanese fashion world to create beautiful and functional apparel to complement his cycling lifestyle in Tokyo.</p><p><img src="/content/images_api/stories_new/ABOUT HIDETO/big/HIDETO-B-001.jpg_small.jpg"/></p><p>Since then, he has gone on to create award-winning collections based on his belief that garment details can improve function and performance for cycling, without compromising aesthetics.</p><p><img src="/content/images_api/stories_new/ABOUT HIDETO/big/HIDETO-B-002.jpg_small.jpg"/></p><p>Hideto’s journey represents the people that have chosen the bicycle as an inseparable part of their everyday life.</p><p><img src="/content/images_api/stories_new/ABOUT HIDETO/big/HIDETO-B-003.jpg_small.jpg"/></p><p>“...the importance of making things is to create each object with a sincere attitude. Inspired by my daily cycling I designed my personal clothing to wear on the bike...”</p><p>PEdAL ED garments bring together Hideto’s belief in the aesthetic and function of cycle clothing through timeless and purposeful designs.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-001.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-003.jpg_small.jpg\');"></div></div></div><p>For transportation, recreation, sports or any riding PEdAL ED products are companions for life.</p>',
                        topImage: '/content/images_api/stories_new/ABOUT HIDETO/big/top.jpg',
                        gallery: [
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-001.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-001.jpg_big.jpg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-007.jpg_big.jpg",
                                id: 6
                            },
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-008.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-008.jpg_big.jpg",
                                id: 7
                            },
                            {
                                small: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-009.jpg_small.jpg",
                                big: "/content/images_api/stories_new/ABOUT HIDETO/gallery/HIDETO-G-009.jpg_big.jpg",
                                id: 8
                            }
                        ]
                    },
                    {
                        id: 2,
                        title: 'ARTCRANK',
                        description: 'There are two ways in Sicily that can give you that castaway feeling, jump on a boat and let yourself go in ...',
                        image: '/content/images_api/stories_new/Artcrank/big/ARTCRANK-B-001.jpeg_small.jpeg',
                        authors: "Words by PEdAL ED<br>Photos by Artcrank",
                        text: '<p>ARTCRANK was founded in 2007 as “A Poster Party For Bike People.”</p><p>PEdAL ED has teamed up with Brooks to celebrate five years ARTCRANK UK, the world’s leading bicycle poster show.</p><p><img src="/content/images_api/stories_new/Artcrank/big/ARTCRANK-B-001.jpeg_small.jpeg"/></p><p>The one-off retrospective event will be the first in a series of collaborations between ARTCRANK, PEdAL ED, and Brooks England, who have teamed up to host poster parties in London and Bristol for 2014.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-001.jpeg_small.jpeg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-002.jpeg_small.jpeg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-003.jpeg_small.jpeg\');"></div></div></div>',
                        topImage: '/content/images_api/stories_new/Artcrank/big/top.jpg',
                        gallery: [
                            {
                                small: "/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-001.jpeg_small.jpeg",
                                big: "/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-001.jpeg_big.jpeg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-002.jpeg_small.jpeg",
                                big: "/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-002.jpeg_big.jpeg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-003.jpeg_small.jpeg",
                                big: "/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-003.jpeg_big.jpeg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-003.jpeg_small.jpeg",
                                big: "/content/images_api/stories_new/Artcrank/gallery/ARTCRANK-G-003.jpeg_big.jpeg",
                                id: 3
                            }
                        ]
                    },
                    {
                        id: 3,
                        title: 'CASTAWAY ON A BICYCLE',
                        description: 'There are two ways in Sicily that can give you that castaway feeling, jump on a boat and let yourself go in ...',
                        image: '/content/images_api/stories_new/Castaway on a Bicycle/big/CASTAWAY-B-001.jpg_small.jpg',
                        authors: "Words by Paolo Ciaberta<br>Photos by Paolo Ciaberta",
                        text: '<p>There are two ways in Sicily that can give you that castaway feeling, jump on a boat and let yourself go in the sea or jump on a bike and lose yourself in the backcountry. I have a bike and not a boat, I suffer of seasickness and whenever I’m on a bike I fell happy. The choice has been simple.</p><p>Far from the wealthy coast, the backcountry is rougher, harder and austere, meanwhile sweet, welcoming, suspended in the light and shadow of an island set in the Mediterranean sea looking both ways towards Africa, Europe and Asia.</p><p><img src="/content/images_api/stories_new/Castaway on a Bicycle/big/CASTAWAY-B-001.jpg_small.jpg"/></p><p>The need for that castaway feeling came because I was looking for ample and unpopulated places, wild and far, where time seemed to stop, contest that I consider ideal to move legs and head. Usually when I get out of home in my bike, for my Sunday ride, I often find myself in places where I already know every single roughness of the road and I don’t think about anything else a part from riding and feeling like a child.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-001.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-003.jpg_small.jpg\');"></div></div></div><p>Cycle touring instead imposes organization and attention, you have to face most situations by trusting only your own instinct, your senses. You have to feel the noises, the air, follow the traces more like an animal than a child, thing that I find moving and gratifying.</p><p>I did almost 350 km, I know that if you don’t go at least around the world is not surprising anymore, but I believe that a journey is not just about distance, it is a matter of deepness, so I could say that they have been 350 km done with care.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-004.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-005.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-006.jpg_small.jpg\');"></div></div></div><p>State highways, country roads, unpaved roads, constantly brightened up by the colors of amazing valleys, corn fields, citrus groves and large grazing. I’ve ridden absorbed in the beauty of an intense light that shows you afar and reconciles you with your spirit. The silences of desolated lands, not yet oppressed by the July sun, makes you feel the freedom of listening just to yourself and your bike.</p><p><img src="/content/images_api/stories_new/Castaway on a Bicycle/big/CASTAWAY-B-002.jpg_small.jpg"/></p><p>On the background stunning little towns on top of mountains are looking gorgeous. They instantly shows how hard it will be to get there, but the desire of reaching them gives you unexpected motivations. May is already hot and sometimes tiredness kills every enthusiasm, but you can not have the wind in your favour every time.</p><p><img src="/content/images_api/stories_new/Castaway on a Bicycle/big/CASTAWAY-B-003.jpg_small.jpg"/></p><p>This is a journey that awake senses, a surprising journey , a journey where one can lose and find himself again.</p><p>In 1817 Goethe published “ Viaggio in Italia” and about Sicily he wrote: “ Italy without Sicily does not leave any image to the spirit. Here is the keyof everything. Purity of contour, suavity of ensemble, degrade of tones, harmony of the sky sea and heart…who has seen them once will never forget them.”</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-007.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-008.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-009.jpg_small.jpg\');"></div></div></div><p>Surely is not the island that Gohete described 200 years ago anymore during his journey in Italy, but there is no doubt that who crosses this land, even just one time, will never forget it for his entire life.</p>',
                        topImage: '/content/images_api/stories_new/Castaway on a Bicycle/big/top.jpg',
                        gallery: [
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-001.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-001.jpg_big.jpg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-007.jpg_big.jpg",
                                id: 6
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-008.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-008.jpg_big.jpg",
                                id: 7
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-009.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-009.jpg_big.jpg",
                                id: 8
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0010.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0010.jpg_big.jpg",
                                id: 9
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0011.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0011.jpg_big.jpg",
                                id: 10
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0012.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0012.jpg_big.jpg",
                                id: 11
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0013.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0013.jpg_big.jpg",
                                id: 12
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0014.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0014.jpg_big.jpg",
                                id: 13
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0015.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0015.jpg_big.jpg",
                                id: 14
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0016.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0016.jpg_big.jpg",
                                id: 15
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0017.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0017.jpg_big.jpg",
                                id: 16
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0018.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0018.jpg_big.jpg",
                                id: 17
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0019.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0019.jpg_big.jpg",
                                id: 18
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0020.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0020.jpg_big.jpg",
                                id: 19
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0021.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0021.jpg_big.jpg",
                                id: 20
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0022.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0022.jpg_big.jpg",
                                id: 21
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0023.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0023.jpg_big.jpg",
                                id: 22
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0024.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0024.jpg_big.jpg",
                                id: 23
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0025.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0025.jpg_big.jpg",
                                id: 24
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0026.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0026.jpg_big.jpg",
                                id: 25
                            },
                            {
                                small: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0027.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Castaway on a Bicycle/gallery/CASTAWAY-G-0027.jpg_big.jpg",
                                id: 26
                            },
                        ]    
                    },
                    {
                        id: 4,
                        title: 'CMWC 2015',
                        description: 'The Cycle Messenger World Championship (CMWC) is the ultimate urban cycling event. Each year, the strongest,...',
                        image: '/content/images_api/stories_new/CMWC 2015/big/CMWC-B-001.jpg_small.jpg',
                        authors: "Words by Paolo Ciaberta<br>Photos by Paolo Ciaberta",
                        text: '<p>The Cycle Messenger World Championship (CMWC) is the ultimate urban cycling event. Each year, the strongest, smartest and fastest bike messengers from around the globe converge to determine who is the best in a variety of disciplines designed to test riders’ physical and mental limits.</p><p><img src="/content/images_api/stories_new/CMWC 2015/big/CMWC-B-001.jpg_small.jpg"/></p><p>The CMWC is at once a world championship sporting event and a festival celebrating messenger culture, a perfect match for the PEdAL ED philosophy of #dressliveride. </p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-001.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-003.jpg_small.jpg\');"></div></div></div><p>The championships host a variety of related galas, shows, parties and vendor markets where spectators mingle with messengers to get a jump on the latest bike trends and urban utilitarian fashion. The side events showcase the artistic, photographic, musical and literary talents of the world’s hardest working professional athletes. While most of the competitors are bike messengers, the events are open to everyone with many non-messengers enjoying the challenge of the competition.</p><p><img src="/content/images_api/stories_new/CMWC 2015/big/CMWC-B-002.jpg_small.jpg"/></p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-004.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-005.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-006.jpg_small.jpg\');"></div></div></div>',
                        topImage: '/content/images_api/stories_new/CMWC 2015/big/top.jpg',
                        gallery: [
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-001.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-001.jpg_big.jpg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-007.jpg_big.jpg",
                                id: 6
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-008.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-008.jpg_big.jpg",
                                id: 7
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-009.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-009.jpg_big.jpg",
                                id: 8
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0010.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0010.jpg_big.jpg",
                                id: 9
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0011.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0011.jpg_big.jpg",
                                id: 10
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0012.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0012.jpg_big.jpg",
                                id: 11
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0013.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0013.jpg_big.jpg",
                                id: 12
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0014.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0014.jpg_big.jpg",
                                id: 13
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0015.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0015.jpg_big.jpg",
                                id: 14
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0016.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0016.jpg_big.jpg",
                                id: 15
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0017.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0017.jpg_big.jpg",
                                id: 16
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0018.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0018.jpg_big.jpg",
                                id: 17
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0019.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0019.jpg_big.jpg",
                                id: 18
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0020.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0020.jpg_big.jpg",
                                id: 19
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0021.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0021.jpg_big.jpg",
                                id: 20
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0022.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0022.jpg_big.jpg",
                                id: 21
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0023.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0023.jpg_big.jpg",
                                id: 22
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0024.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0024.jpg_big.jpg",
                                id: 23
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0025.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0025.jpg_big.jpg",
                                id: 24
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0026.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0026.jpg_big.jpg",
                                id: 25
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0027.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0027.jpg_big.jpg",
                                id: 26
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0028.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0028.jpg_big.jpg",
                                id: 27
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0029.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0029.jpg_big.jpg",
                                id: 28
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0030.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0030.jpg_big.jpg",
                                id: 29
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0031.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0031.jpg_big.jpg",
                                id: 30
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0032.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0032.jpg_big.jpg",
                                id: 31
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0033.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0033.jpg_big.jpg",
                                id: 32
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0034.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0034.jpg_big.jpg",
                                id: 33
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0035.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0035.jpg_big.jpg",
                                id: 34
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0036.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0036.jpg_big.jpg",
                                id: 35
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0037.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0037.jpg_big.jpg",
                                id: 36
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0038.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0038.jpg_big.jpg",
                                id: 37
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0039.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0039.jpg_big.jpg",
                                id: 38
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0040.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0040.jpg_big.jpg",
                                id: 39
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0041.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0041.jpg_big.jpg",
                                id: 40
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0042.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0042.jpg_big.jpg",
                                id: 41
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0043.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0043.jpg_big.jpg",
                                id: 42
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0044.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0044.jpg_big.jpg",
                                id: 43
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0045.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0045.jpg_big.jpg",
                                id: 44
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0046.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0046.jpg_big.jpg",
                                id: 45
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0047.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0047.jpg_big.jpg",
                                id: 46
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0048.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0048.jpg_big.jpg",
                                id: 47
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0049.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0049.jpg_big.jpg",
                                id: 48
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0050.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0050.jpg_big.jpg",
                                id: 49
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0051.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0051.jpg_big.jpg",
                                id: 50
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0052.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0052.jpg_big.jpg",
                                id: 51
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0053.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0053.jpg_big.jpg",
                                id: 52
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0054.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0054.jpg_big.jpg",
                                id: 53
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0055.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0055.jpg_big.jpg",
                                id: 54
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0056.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0056.jpg_big.jpg",
                                id: 55
                            },
                            {
                                small: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0057.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CMWC 2015/gallery/CMWC-G-0057.jpg_big.jpg",
                                id: 56
                            },
                        ]
                    },
                    {
                        id: 5,
                        title: 'CYCLE2SYDNEY',
                        description: 'IT’S  not every day you get stopped by Kazakhstan police while relieving yourself on the side of a highway. ...',
                        image: '/content/images_api/stories_new/CYCLE2SYDNEY/big/C2S-B-001.jpg_small.jpg',
                        authors: "Words by Rebecca Isaacs<br>Photos by Kevin Downey",
                        text: '<p>IT’S  not every day you get stopped by Kazakhstan police while relieving yourself on the side of a highway. But then, cycling 25,000km across the world isn’t exactly normal.</p><p>“Once we zipped up, the officers told us we would be fined,” 56-year-old Belgian adventurer Patrick Abrams said. “I gave them my Visa card.”</p><p>Abrams and his bike-mad pal, 28-year-old Irishman Kevin Downey, will roll into Sydney on September 9 to complete their epic ride from London, covering 175km per day.</p><p><img src="/content/images_api/stories_new/CYCLE2SYDNEY/big/C2S-B-001.jpg_small.jpg"/></p><p>It’s a perfect finish to an adventure that started in 2012, when Abrams was cycling to his mother’s house for a bowl of soup.</p><p>“I passed a young man riding with luggage and a guitar and asked, ‘Where are you going?’ He told me he wanted to travel the world so I invited him for lunch.”</p><p>The young man was Downey.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-001.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-003.jpg_small.jpg\');"></div></div></div><p>After years of planning, this unlikely pair have spent the past few months scoffing burgers, riding up Chinese mountains and battling the Aussie outback together.</p><p>The odds were stacked against Abrams completing the four-and-a-half-month journey according to plan, given his doctor told him a September finish would be unlikely.</p><p>But the reformed smoker and drinker said it all came down mindset.</p><p>“If we can both make jokes, laugh and whistle when the alarm goes off at 5.30am, I don’t think our bodies have a problem with the physical effort,” he said.</p><p><img src="/content/images_api/stories_new/CYCLE2SYDNEY/big/C2S-B-002.jpg_small.jpg"/></p><p><img src="/content/images_api/stories_new/CYCLE2SYDNEY/big/C2S-B-003.jpg_small.jpg"/></p><p>Downey is a seasoned adventurer. It was only in January this year that he finished a solo world tour by bike.</p><p>After crossing Europe, China, Laos, Thailand, Malaysia, Indonesia, and the Australian East Coast, both men agreed China offered “the best package for cyclists.”</p><p>“The people, the everchanging landscapes and the food are exactly what adventure travelling is about,” Abrams said.</p><p>“With 5,200km to complete within a 30 day visa, China was a race against time,” he said.</p><p><img src="/content/images_api/stories_new/CYCLE2SYDNEY/big/C2S-B-004.jpg_small.jpg"/></p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-004.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-005.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-006.jpg_small.jpg\');"></div></div></div><p>What’s next? Abrams will travel around Australia with his wife. Downey plans to run the Dublin marathon in October, with permission from his other half of course.</p><p>“As far as more adventures go, I’ll have to ask the girlfriend. She is Mexican and deserves a medal for her patience so maybe a new life in Mexico awaits,” he said.</p><p><img src="/content/images_api/stories_new/CYCLE2SYDNEY/big/C2S-B-005.jpg_small.jpg"/></p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-007.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-008.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-009.jpg_small.jpg\');"></div></div></div>',
                        topImage: '/content/images_api/stories_new/CYCLE2SYDNEY/big/top.jpg',
                        gallery:[
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-001.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-001.jpg_big.jpg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-007.jpg_big.jpg",
                                id: 6
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-008.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-008.jpg_big.jpg",
                                id: 7
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-009.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-009.jpg_big.jpg",
                                id: 8
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0010.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0010.jpg_big.jpg",
                                id: 9
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0011.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0011.jpg_big.jpg",
                                id: 10
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0012.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0012.jpg_big.jpg",
                                id: 11
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0013.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0013.jpg_big.jpg",
                                id: 12
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0014.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0014.jpg_big.jpg",
                                id: 13
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0015.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0015.jpg_big.jpg",
                                id: 14
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0016.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0016.jpg_big.jpg",
                                id: 15
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0017.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0017.jpg_big.jpg",
                                id: 16
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0018.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0018.jpg_big.jpg",
                                id: 17
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0019.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0019.jpg_big.jpg",
                                id: 18
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0020.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0020.jpg_big.jpg",
                                id: 19
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0021.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0021.jpg_big.jpg",
                                id: 20
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0022.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0022.jpg_big.jpg",
                                id: 21
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0023.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0023.jpg_big.jpg",
                                id: 22
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0024.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0024.jpg_big.jpg",
                                id: 23
                            },
                            {
                                small: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0025.jpg_small.jpg",
                                big: "/content/images_api/stories_new/CYCLE2SYDNEY/gallery/C2S-G-0025.jpg_big.jpg",
                                id: 24
                            },
                        ]
                    },
                    {
                        id: 8,
                        title: 'DARIO PEGORETTI',
                        description: 'Dario Pegoretti is one of the most colorful characters in the bicycle industry. His hand-painted frames (cou...',
                        image: '/content/images_api/stories_new/Pegoretti/big/DARIO-B-001.jpg_small.jpg',
                        authors: "Words by Adam Leddin<br>Photos by Luca Mathia",
                        text: '<p>Dario Pegoretti is one of the most colorful characters in the bicycle industry. His hand-painted frames (coupled with his technical innovations and custom drawn Columbus and Deda tubes) are some of the most recognizable in the industry. Whether the paint schemes are to your taste or not, Dario injects a refreshing and typically Italian dash of color and panache to the world of the custom bicycle.<p><p><img src="/content/images_api/stories_new/Pegoretti/big/DARIO-B-001.jpg_small.jpg"/></p><p>Luigino Milani was your teacher when you did your apprenticeship. In regards to your painting, who has been your influences? Do you have a favorite artist? Regarding the paint, I have many influences. Not only from artists or paintings, my interest focusing around street art, informal from the 60’s but sometimes I have taken some ideas from women magazine or from advertising banner or anything what inspired me.<p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-001.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-003.jpg_small.jpg\');"></div></div></div><p>One of your frames, the Big Leg Emma, is named after a Frank Zappa song and another, the Marcelo Thelonius refers to the jazz great Thelonius Monk. Do you listen to music while you paint, and how necessary is music to inspiring you? Music is an important part of the shop, the first thing that we do in the morning when we arrive here is to push on the amplifier button.<p><p><img src="/content/images_api/stories_new/Pegoretti/big/DARIO-B-002.jpg_small.jpg"/></p><p>Have you always been a painter? When did you start painting your frames? No, I am not a painter, we open our paint shop in the 97, without any background, was a jump in the dark, the results are not too bad.<p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-004.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-005.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-006.jpg_small.jpg\');"></div></div></div><p>Do you only paint frames, do you paint canvasses as well, or keep a sketchbook? Sometimes I paint on canvas or paper but just for myself.<p><p>A technical question: what paint do you use — enamels or something similar? The paint sequence is primer, base coat, clear coat. But for many of my ‘WILD’ paint schemes I use piece of newspaper, powder, water color, coffee grain as i feel myself on that day.<p><p>A customer can request a particular color scheme when ordering a Pegoretti. Which is your favorite scheme to paint, and why? There is no favorite, I like all of them.<p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-007.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-008.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-009.jpg_small.jpg\');"></div></div></div><p>The Ayers Rock color scheme is obviously influenced by the dot painting of the Australian Aborigines. What is the significance, did you visit Australia and Uluru? I have never been in Australia yet but the aboriginal art touched me deeply because is clean and honest and deeply personal, the harmony of the colors that they use are amazing and they reflect the spirit of the soil.<p><p><img src="/content/images_api/stories_new/Pegoretti/big/DARIO-B-003.jpg_small.jpg"/></p><p>You could have become known as a great Italian frame builder on the strength of your frames alone. How has your art helped you define yourself? It is true that i have ‘used’ my paint schemes to give to my products a strong imprint but for the first I am a frame builder and the technical part of the job, the quality of the craftsmanship, the development of new solution or tube set is more important than the aesthetic part. At the beginning my paint scheme was painted just to try to change some conventional rules, at the end of the game a frame have a surface that I can use in many different way to express myself or my thoughts.<p>',
                        topImage: '/content/images_api/stories_new/Pegoretti/big/top.jpg',
                        gallery: [
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-001.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-001.jpg_big.jpg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-007.jpg_big.jpg",
                                id: 6
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-008.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-008.jpg_big.jpg",
                                id: 7
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-009.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-009.jpg_big.jpg",
                                id: 8
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-0010.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-0010.jpg_big.jpg",
                                id: 9
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-0011.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-0011.jpg_big.jpg",
                                id: 10
                            },
                            {
                                small: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-0012.jpg_small.jpg",
                                big: "/content/images_api/stories_new/Pegoretti/gallery/DARIO-G-0012.jpg_big.jpg",
                                id: 11
                            }

                        ]
                    },
                    {
                        id: 9,
                        title: 'RED HOOK CRITERIUM MILANO',
                        description: 'The third and final race in the 2014 Championship Series took place in Milano Italy on the fastest of this y...',
                        image: '/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/big/RHC-B-001.jpg_small.jpg',
                        authors: "Words by Adam Leddin<br>Photos by Luca Mathia",
                        text: '<p>The third and final race in the 2014 Championship Series took place in Milano Italy on the fastest of this year’s courses. With 250 racers vying for the 95 spots in the main race, the qualifying rounds were hotly contested and it soon became apparent that last year’s qualifying course record of 1:37.90 would be surpassed and it was the Barcelona champion, Julio Padilla, who shattered the record with the race’s fastest qualifying time of 1:33.43.</p><p><img src="/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/big/RHC-B-001.jpg_small.jpg"/></p><p>With more than 8,000 cheering spectators lining the race course, the men’s race began with a full on 95 racer sprint into the first turn and Mario Paz Duque, at this point a specialist in the discipline, captured the first lap prime followed closely by Eduard Grosu and Julio Padilla.</p><p>The successive laps were characterized by a continuous upping of the tempo especially by the Puerto Rican based Team Impulse Stage, who yet again proved itself to be the only team – probably in the history of the Red Hook Series – to be able to strategically impose itself on the front of the race.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-003.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-004.jpg_small.jpg\');"></div></div></div><p>The 12th lap prime was easily won by Grosu in a sign of things to come. After a slight slowing of the pace on the 13th lap, the 14th saw Diego Yepez break free off the front in an echo of a similar move made by his Team Impulse Stage teammate in Barcelona. He was followed only by Ivan Ravaioli. By the next lap the duo’s gap had opened up to a notable 9 seconds with Iride – Demode Sc’s Nicholas Varani and championship leader Thibaud Lhenry taking it upon themselves to do the chase work. By the 17th lap we again had gruppo compatto and the race relaxed for just a moment. But it was Team Impulse Stage which again took the initiative on lap 19, with older brother, Alejandro Padilla, and teammate Diego Yepez going to the front to further drive the pace and split the front group.</p><p><img src="/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/big/RHC-B-002.jpg_small.jpg"/></p><p>Going into the last lap, Julio Padilla hit the front followed by Grosu, Ravaioli, Agusto Reati, Paz Duque, Neil Bezdek, Pablo Rodriguez, Nicoletti Stefano, Evan Murphy and Umberto Marengo holding the top ten positions. The last lap was an all out battle for positioning with Murphy setting the fastest lap of the race of 1:32.88 while he moved up from 10th to 5th in the final 1,300 meters.</p><p>Grosu, seasoned from a year racing against the world’s best pros, made all the right moves, coming out of the final turn first wheel, starting his sprint early, and quickly distancing his rivals in the final 200 meters to defend his crown at the Milano Red Hook Criterium. In the sprint for second, Ravaioli came out of the final turn in third wheel but was able to pass Julio Padilla who took third place.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-005.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-006.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-007.jpg_small.jpg\');"></div></div></div><p>Thibaud Henry, coming in 16th, did enough to seal the individual points classification, while Iride – Demode Sc, always visible and active near the front of the race stole the overall team classification from Team Cinelli Chrome. Diego Yepez took home the Rockstar Games Top Antagonist Award for his selfless and aggressive ride to benefit his team leader, Julio Padilla.</p>',
                        topImage: '/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/big/top.jpg',
                        gallery:[
                            {
                                small: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/RED HOOK CRITERIUM - MILANO/gallery/RHC-G-007.jpg_big.jpg",
                                id: 6
                            },

                        ]
                    },
                    {
                        id: 10,
                        title: 'SUPERENDURO B-ROAD',
                        description: 'A brilliant intuition, a format fun and a great battle for the win are the ingredients of the success of thi...',
                        image: '/content/images_api/stories_new/SUPERENDURO BROAD/big/BROAD-B-001.jpg_small.jpg',
                        authors: "Words by Superenduro b-road<br>Photos by Nicola Damonte",
                        text: '<p>A brilliant intuition, a format fun and a great battle for the win are the ingredients of the success of this edition number zero Superenduro B Road in La Morra.</p><p><img src="/content/images_api/stories_new/SUPERENDURO BROAD/big/BROAD-B-001.jpg_small.jpg"/></p><p>The bet is won. Superenduro B Road intrigued, amazed and eventually won over the 120 competitors who took part to experiment of enduro bike racing, "conceived by Franco Monchiero. Sun, wine and spirit of this exciting new formula did the rest!</p><p>At the start, the battery characteristics from 6 installments with detachments of one minute of each other to make transfers a pleasant ride with friends, sports athletes and enthusiasts but not only. There are also numerous "working in the sector" present in the race, in order to understand and evaluate not so much the event itself itself as perhaps the movement in which the show Superenduro B-Road will appeal and is giving voice. Not only Italian, but also important international figures from the US and France were on the starting line to personally test the format. Now we are sure that they will return home with the knowledge that Italy is still able to innovate.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-001.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-003.jpg_small.jpg\');"></div></div></div><p>The beauty of the landscapes of the Langhe, made even more remarkable by the summer day, the incredible hospitality of the territory, topped with delicious food and wine offered at the refreshment of the countries touched by race and the impeccable organization of Superenduro, they have certainly contributed to the participants\' satisfaction and the success of the event. But, as in any self-respecting race bike, what it really passionate audience and media was the battle for the victory, compelling and fought until the last meters.</p><p><img src="/content/images_api/stories_new/SUPERENDURO BROAD/big/BROAD-B-002.jpg_small.jpg"/></p><p>Stefano Corino and Andrea Bugnone have kept everyone in suspense for 7 hours of the race! The gap between the two has always been on the edge of the latter and at the finish of the last special stage in the paddock of La Morra the audience shuddered to know the outcome. Upon arrival of the two rivals there was a moment of suspense as to who was the winner ... the time was really tight. On the top step of the podium salt Corino for just 2/10 (about 1h and 15min of time trials) on Bugnone. In third place ranks Emanuele Poli +3: 26 from the first.</p><p>In women, the victory goes to Angela Stefani, ahead of the two sisters Elena and Valentina Busin, second and third respectively.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-004.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-005.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-006.jpg_small.jpg\');"></div></div></div><p>The compliments are still to all finishers of this first edition of Superenduro B-Road, is for believing in an event even without classification, it is to be able to finish a race, so fun and exciting, but also very hard, challenging: 110km of ups and downs of different terrains with sometimes very tiring as the long climb Champions PS3 or highly uneven as the middle section of the special Red Bull, the PS2.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-007.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-008.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-009.jpg_small.jpg\');"></div></div></div><p><img src="/content/images_api/stories_new/SUPERENDURO BROAD/big/BROAD-B-003.jpg_small.jpg"/></p><p>Even the organizational effort was not indifferent and valuable was the support of technical partners Scott, Ritchey, pedaled, Effect Mariposa, Santacruz, Brooks England, Red Bull, Muc Off and territorial Association RDR, Mangialonga Cantina Contratto, La Cantina Comunale Morra, Barolo Night, Study Physiotherapy Leonardo Plan and the municipalities of La Morra, Bossolasco, Niella Belbo, Feisoglio, Cravanzana, Borgomale, who have not only made the event possible, but also actively participated in the construction.</p><p>Now eyes are already focused on Superenduro B-Road # 2. The feedback gathered are many and equally different from each other. Will certainly make the calibrations, to refine some details, but what until recently was a subdued, it is now a reality and the curiosity that drove the participation now gives way to the expectation and the desire to be there to find out how the B -road will surprise us again in the next edition!</p>',
                        topImage: '/content/images_api/stories_new/SUPERENDURO BROAD/big/top.jpg',
                        gallery:[
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-001.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-001.jpg_big.jpg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-007.jpg_big.jpg",
                                id: 6
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-008.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-008.jpg_big.jpg",
                                id: 7
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-009.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-009.jpg_big.jpg",
                                id: 8
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0010.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0010.jpg_big.jpg",
                                id: 9
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0011.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0011.jpg_big.jpg",
                                id: 10
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0012.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0012.jpg_big.jpg",
                                id: 11
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0013.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0013.jpg_big.jpg",
                                id: 12
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0014.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0014.jpg_big.jpg",
                                id: 13
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0015.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0015.jpg_big.jpg",
                                id: 14
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0016.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0016.jpg_big.jpg",
                                id: 15
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0017.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0017.jpg_big.jpg",
                                id: 16
                            },
                            {
                                small: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0018.jpg_small.jpg",
                                big: "/content/images_api/stories_new/SUPERENDURO BROAD/gallery/BROAD-G-0018.jpg_big.jpg",
                                id: 17
                            },

                        ]
                    },
                    {
                        id: 11,
                        title: 'TRANSCONTINENTAL RACE 2013',
                        description: '“London to Istanbul within two weeks, overcoming more than 3100km, 30.000m of altitude gain and crossing 14 ...',
                        image: '/content/images_api/stories_new/TCR 1/big/TCR1-B-001.jpg_small.jpg',
                        authors: "Words by Recep Yesil<br>Photos by ertzui ° film",
                        text: '<p>“London to Istanbul within two weeks, overcoming more than 3100km, 30.000m of altitude gain and crossing 14 european borders. Unsupported, following a route of their choice, day and night, rain or shine, crossing the whole european continent.</p><p><img src="/content/images_api/stories_new/TCR 1/big/TCR1-B-001.jpg_small.jpg"/></p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 1/gallery/TCR1-G-001.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 1/gallery/TCR1-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 1/gallery/TCR1-G-003.jpg_small.jpg\');"></div></div></div><p>We supported Recep Yesil on the first Transcontinental Race.</p>',
                        topImage: '/content/images_api/stories_new/TCR 1/big/top.jpg',
                        gallery:[
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-001.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-001.jpg_big.jpg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-007.jpg_big.jpg",
                                id: 6
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-008.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-008.jpg_big.jpg",
                                id: 7
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-009.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-009.jpg_big.jpg",
                                id: 8
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-0010.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-0010.jpg_big.jpg",
                                id: 9
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-0011.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-0011.jpg_big.jpg",
                                id: 10
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-0012.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 1/gallery/TCR1-G-0012.jpg_big.jpg",
                                id: 11
                            },

                        ]
                    },
                    {
                        id: 12,
                        title: 'TRANSCONTINENTAL RACE 2014',
                        description: 'As winner of the 1st edition, the expectations were quite high so I came out to meet the expectations. Fairl...',
                        image: '/content/images_api/stories_new/TCR 2/big/TCR2-B-001.jpg_small.jpg',
                        authors: "Words by Kristof Allegaert<br>Photos by Matthias Wjst",
                        text: '<p>As winner of the 1st edition, the expectations were quite high so I came out to meet the expectations.</p><p>Fairly early in the year I started reeling off my mileage so as to have a good foundation. Once the list of participants was available I took a good look at what names were on it, of course, there was Richard D. and he wanted to take revenge. Also keep in mind that there were some strangers who wanted to set a very good time.</p><p>Because there is no route set I got to make one, this was work that was quite meticulously done. What is the “right” way, this road is faster …? I created a rough schedule of the day distances.</p><p><img src="/content/images_api/stories_new/TCR 2/big/TCR2-B-001.jpg_small.jpg"/></p><p>August 9: London > Persan: 357 km</p><p>At the start I had a quick chat with Richard who told me that it was possible to catch the 12 noon ferry from Dover. My first thought was this is impossible but because we rode with a neat bunch, with a bicycle speed of 40km / h between London and Dover, we arrived in Dover at 11:35. Because the queue at the counter for the company we’d booked with was taking a long time we bought another ticket with competitor, the check-in had already ended but issuing 3 tickets wasn’t too much work and we took a ferry at 12:15. In short, I was ahead of my schedule. Once in Calais we each chose our own best path. My plan was to sleep before the first control.</p><p><img src="/content/images_api/stories_new/TCR 2/big/TCR2-B-002.jpg_small.jpg"/></p><p>August 10: Persan > Belfort: 450 km</p><p>Crossing the centre of Paris is always a bit of adventure, even on a Sunday morning but finally sometime before 6am I arrived at the first control in 6th place. To receive the stamp from Mike Hall was fantastic but I was more than 3 hours behind the first racer. My question was actually who is Josh, as an experienced 24 hour rider, I had to take account of him. In the afternoon, near Troyes I see him standing with his bike at a bakery, we wave and I was very happy to know that we were “together” again.</p><p>The weather went from bad to worse, first normal rain then changing to pouring rain and in the evening even to a small tornado. The trees in the forest gave some shelter but I had to hold my handlebars with both hands to avoid being blown away. In retrospect, I should have just waited half an hour at the side of the road, but yes, it’s a race and you don’t want to lose too much time so you continue. Because there was no better weather in sight I decided to sleep near Belfort.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-001.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-002.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-003.jpg_small.jpg\');"></div></div></div><p>August 11: Belfort > Stelvio: 439 km</p><p>Mostly rain. After a short night of sleep much rain had already fallen but apparently there was still enough in the air to make it keep raining. All day. Because everything you have is wet it can’t get even wetter! Continuing is the only solution, keep cycling. The advantage of this trick is of course that the miles accumulate. Switzerland is familiar ground to me, and Flüelapass Ofenpass was reached around 5pm. The latter, of course, opened the perspective of still cycling the Stelvio Pass the same day.</p><p><img src="/content/images_api/stories_new/TCR 2/big/TCR2-B-003.jpg_small.jpg"/></p><p>August 12: Stelvio > Bakar: 487 km</p><p>The advantage today is that it will be downhill for a long time now and I can leave the clouds behind me. Today it will be just a day to do kilometers.</p><p>Around Trieste it was clear that we are back in a very touristic place, the advantage is that there are many shops and restaurants. I’ve actually never seen the border with Slovenia, but the drive out of it was just a little show of your passport. Slovenia was still good for 30 kilometers. On to the third country for today “Long Live Europe”, Croatia, where the border was a serious matter. Once over the border it was back downhill to Rijeka where there are too many police were around. OK, no police is also something but this was too much.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-004.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-005.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-006.jpg_small.jpg\');"></div></div></div><p>August 13: Bakar > Capljina: 438 km</p><p>Soon I was cycling on a nice stretch of road along the coastline in Croatia. But because I feared large crowds along this was I chose a parallel way inland. This road ran through an incredibly beautiful piece of nature that certainly amazed me.</p><p>Although it was a very empty area there was quite a lot of traffic. Begining around noon I started looking for somewhere to have a meal but there was not much choice, the only solution to continue cycling until I found something. Around 1pm I see advertising for a restaurant 5km further, hoping I’m not too late because I was really starting to get hungry and thirsty too. Once there, all tables are perfectly laid out but it turns out I cannot get a meal! They are expecting three full buses with tourists and need to operate very smoothly.</p><p>15km from here, there is another restaurant where they certainly could serve as I explained that I had really big appetite and half an hour is worth 15 km of cycling. She wanted to give me a sandwich “on the go”. Simply fantastic. This turned out to be a kind of religious region, hence the “many tourist” traffic.</p><p>The rest of the afternoon a little up and down with a nice head wind, it would be too easy to be sure. Once darkness fell I came from many small groups of people who were walking along the road. My first idea was that this was something like a night walk, but there were just too many. Then once again stopped to ask for an explanation and I got a response that they were from a kind of pilgrimage / penance.</p><p><img src="/content/images_api/stories_new/TCR 2/big/TCR2-B-004.jpg_small.jpg"/></p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-007.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-008.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-009.jpg_small.jpg\');"></div></div></div><p>August 14: Capljina > Podgorica: 344km</p><p>Today I planned to arrive at CP3 around noon but first I had to do my last kilometers in Bosnia, the border to Monte Negro and then the famous climb to Lovcen.</p><p>Because the ride to the lake took longer than expected, I took a meal at the lake before I started the climb.</p><p>Once I get to the top of the checkpoint Mike told me that I had taken an illegal ferry. UHHH it felt like a slap in the face, ferry / illegal / ..? Of course I could not say anything when Mike showed it on paper, partly because I did this unintentionally. To correct this error there was nothing else to do but to redo the whole piece around the lake, which is actually an inlet of the sea, cycling back. 5 hrs later I came back up to the checkpoint where I heard that everything is in order.</p><p>I had by this error / detour / loss of time found a new motivation to go!</p><p>August 15: Podgorica > Sofia: 704 km</p><p>My first job today was to go over an unknown col, I knew neither the length nor height, I just knew I had to go.</p><p><img src="/content/images_api/stories_new/TCR 2/big/TCR2-B-005.jpg_small.jpg"/></p><p>Because I was in Kosovo, near the border, I saw quite a lot of soldiers, this was a result of the war, there is still a fire smouldering? The people there have a fantastic piece of nature but all their waste was dumped along one piece of road. If you should happen to be cycling against wind it is a dreadful smell. That night I tried to send a message via my mobile phone to my wife but it seemed to not work. Phone off and back on might be a solution but no. What is going on here? Again I try and I actually started to get scared when there really was nothing very wrong. In fact, the only solution was to just keep cycling for as long as possible, to give those watching at home a reassuring feeling. As long as my “dot” moved on the map I was alive. When I stopped around midnight at a restaurant there I asked if I could send a message to say that everything was OK via their mobile phone. I’ve heard that the service of the national telephone company is very bad. Because the border with Bulgaria came into view I then once again rode well. Back to three countries in one day.</p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0010.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0011.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0012.jpg_small.jpg\');"></div></div></div><p>August 16: Sofia > Istanbul: 608 km</p><p>Now the finish line was in sight and I had passed the largest mountains so I could start the countdown. But boredom began to strike after a short time, monotony, concentration faded, actually a very dangerous combination.</p><p><img src="/content/images_api/stories_new/TCR 2/big/TCR2-B-001.jpg_small.jpg"/></p><div class="gallery"><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0013.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0014.jpg_small.jpg\');"></div></div><div class="gallery-item"><div style="background-image: url(\'/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0015.jpg_small.jpg\');"></div></div></div><p>Then I got the bright idea to finish before 8am English time! This felt agreeable, 400km and 16 hours before Big Ben struck, very risky given the circumstances, but I accepted the challenge within the challenge!  This also meant that I had to keep cycling, no time to sleep or even have a slightly longer rest break.  Only then did I begin to realize what I had said, hopefully I would not lose too much time at the border with Turkey, no flat tyre(s) …. Because of the late hour, there was not much traffic on the road so I could keep cycling at a nice pace which made it good and the challenge went ahead. So good that I was able to build a small margin, so why not refine my goal, build on this a little more?  I eventually arrived at 7am exactly English time, the sprint to arrive at 6:59 failed, a total time between the start in London and finish in Istanbul 7 days 23h 00min.</p>',
                        topImage: '/content/images_api/stories_new/TCR 2/big/top.jpg',
                        gallery:[
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-001.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-001.jpg_big.jpg",
                                id: 0
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-002.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-002.jpg_big.jpg",
                                id: 1
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-003.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-003.jpg_big.jpg",
                                id: 2
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-004.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-004.jpg_big.jpg",
                                id: 3
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-005.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-005.jpg_big.jpg",
                                id: 4
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-006.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-006.jpg_big.jpg",
                                id: 5
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-007.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-007.jpg_big.jpg",
                                id: 6
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-008.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-008.jpg_big.jpg",
                                id: 7
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-009.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-009.jpg_big.jpg",
                                id: 8
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0010.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0010.jpg_big.jpg",
                                id: 9
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0011.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0011.jpg_big.jpg",
                                id: 10
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0012.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0012.jpg_big.jpg",
                                id: 11
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0013.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0013.jpg_big.jpg",
                                id: 12
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0014.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0014.jpg_big.jpg",
                                id: 13
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0015.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0015.jpg_big.jpg",
                                id: 14
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0016.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0016.jpg_big.jpg",
                                id: 15
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0017.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0017.jpg_big.jpg",
                                id: 16
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0018.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0018.jpg_big.jpg",
                                id: 17
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0019.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0019.jpg_big.jpg",
                                id: 18
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0020.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0020.jpg_big.jpg",
                                id: 19
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0021.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0021.jpg_big.jpg",
                                id: 20
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0022.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0022.jpg_big.jpg",
                                id: 21
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0023.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0023.jpg_big.jpg",
                                id: 22
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0024.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0024.jpg_big.jpg",
                                id: 23
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0025.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0025.jpg_big.jpg",
                                id: 24
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0026.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0026.jpg_big.jpg",
                                id: 25
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0027.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0027.jpg_big.jpg",
                                id: 26
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0028.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0028.jpg_big.jpg",
                                id: 27
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0029.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0029.jpg_big.jpg",
                                id: 28
                            },
                            {
                                small: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0030.jpg_small.jpg",
                                big: "/content/images_api/stories_new/TCR 2/gallery/TCR2-G-0030.jpg_big.jpg",
                                id: 29
                            },

                        ]
                    }
                ];


                return items;
            }


        }
})();