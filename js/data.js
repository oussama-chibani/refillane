/* REFILLANE catalog */
const GAMES = [
  {id:"free-fire",name:"Free Fire",cat:"mobile",currency:"Diamonds",from:0.99,img:"free-fire.jpg",hot:true,packs:[[100,0.99],[310,2.99],[520,4.99],[1060,9.99],[2180,19.99],[5600,49.99]]},
  {id:"pubg-mobile",name:"PUBG Mobile",cat:"mobile",currency:"UC",from:0.99,img:"pubg-mobile.jpg",hot:true,packs:[[60,0.99],[325,4.99],[660,9.99],[1800,24.99],[3850,49.99],[8100,99.99]]},
  {id:"mobile-legends",name:"Mobile Legends",cat:"mobile",currency:"Diamonds",from:1.19,img:"mobile-legends.jpg",hot:true,packs:[[86,1.19],[172,2.39],[257,3.59],[706,9.49],[1412,18.99],[3688,47.99]]},
  {id:"genshin-impact",name:"Genshin Impact",cat:"mobile",currency:"Genesis Crystals",from:0.99,img:"genshin-impact.jpg",packs:[[60,0.99],[300,4.99],[980,14.99],[1980,29.99],[3280,49.99],[6480,99.99]]},
  {id:"valorant",name:"Valorant",cat:"pc",currency:"VP",from:4.99,img:"valorant.jpg",hot:true,packs:[[475,4.99],[1000,9.99],[2050,19.99],[3650,34.99],[5350,49.99],[11000,99.99]]},
  {id:"league-of-legends",name:"League of Legends",cat:"pc",currency:"RP",from:4.99,img:"league-of-legends.jpg",packs:[[575,4.99],[1380,10.99],[2800,21.99],[5000,37.99],[7200,52.99],[15000,104.99]]},
  {id:"roblox",name:"Roblox",cat:"mobile",currency:"Robux",from:4.99,img:"roblox.jpg",hot:true,packs:[[400,4.99],[800,9.99],[1700,19.99],[4500,49.99],[10000,99.99],[22500,199.99]]},
  {id:"fortnite",name:"Fortnite",cat:"console",currency:"V-Bucks",from:8.99,img:"fortnite.jpg",packs:[[1000,8.99],[2800,22.99],[5000,36.99],[13500,89.99]]},
  {id:"brawl-stars",name:"Brawl Stars",cat:"mobile",currency:"Gems",from:1.99,img:"brawl-stars.jpg",packs:[[30,1.99],[80,4.99],[170,9.99],[360,19.99],[950,49.99],[2000,99.99]]},
  {id:"clash-of-clans",name:"Clash of Clans",cat:"mobile",currency:"Gems",from:0.99,img:"clash-of-clans.jpg",packs:[[80,0.99],[500,4.99],[1200,9.99],[2500,19.99],[6500,49.99],[14000,99.99]]},
  {id:"cod-mobile",name:"Call of Duty: Mobile",cat:"mobile",currency:"CP",from:0.99,img:"cod-mobile.jpg",packs:[[80,0.99],[420,4.99],[880,9.99],[2400,24.99],[5000,49.99],[10800,99.99]]},
  {id:"ea-fc-mobile",name:"EA FC Mobile",cat:"mobile",currency:"FC Points",from:0.99,img:"ea-fc-mobile.jpg",packs:[[100,0.99],[520,4.99],[1050,9.99],[2150,19.99],[5750,49.99],[12000,99.99]]},
  {id:"efootball",name:"eFootball",cat:"mobile",currency:"Coins",from:0.99,img:"efootball.jpg",packs:[[100,0.99],[550,4.99],[1040,8.99],[2130,17.99],[5500,44.99],[12800,99.99]]},
  {id:"apex-legends",name:"Apex Legends",cat:"pc",currency:"Apex Coins",from:9.99,img:"apex-legends.jpg",packs:[[1000,9.99],[2150,19.99],[4350,39.99],[6700,59.99],[11500,99.99]]},
  {id:"honor-of-kings",name:"Honor of Kings",cat:"mobile",currency:"Tokens",from:0.99,art:["HoK","#7a4a1f"],packs:[[80,0.99],[400,4.99],[800,9.99],[2000,24.99],[4000,49.99],[8000,99.99]]},
  {id:"zenless-zone-zero",name:"Zenless Zone Zero",cat:"mobile",currency:"Monochromes",from:0.99,art:["ZZZ","#3d3a34"],packs:[[60,0.99],[300,4.99],[980,14.99],[1980,29.99],[3280,49.99],[6480,99.99]]},
  {id:"wuthering-waves",name:"Wuthering Waves",cat:"mobile",currency:"Lunites",from:0.99,art:["WW","#274b4a"],packs:[[60,0.99],[300,4.99],[980,14.99],[1980,29.99],[3280,49.99],[6480,99.99]]},
  {id:"delta-force",name:"Delta Force",cat:"pc",currency:"Delta Coins",from:0.99,art:["DF","#4a4438"],packs:[[60,0.99],[300,4.99],[680,9.99],[1680,24.99],[3280,49.99],[6480,99.99]]},
  {id:"blood-strike",name:"Blood Strike",cat:"mobile",currency:"Gold",from:0.99,art:["BS","#6e2b26"],packs:[[100,0.99],[520,4.99],[1050,9.99],[2150,19.99],[5600,49.99],[11500,99.99]]},
  {id:"stumble-guys",name:"Stumble Guys",cat:"mobile",currency:"Gems",from:1.99,art:["SG","#5b4a7a"],packs:[[160,1.99],[400,4.99],[850,9.99],[1800,19.99],[5000,49.99],[11000,99.99]]},
  {id:"minecraft",name:"Minecraft",cat:"console",currency:"Minecoins",from:1.99,art:["MC","#3f5a2e"],packs:[[320,1.99],[1020,5.99],[1720,9.99],[3500,19.99],[8800,49.99]]},
  {id:"steam-wallet",name:"Steam Wallet",cat:"cards",currency:"Wallet Code",from:5,art:["ST","#2e3d4d"],packs:[[5,5],[10,10],[20,20],[50,50],[100,100]]},
  {id:"playstation-store",name:"PlayStation Store",cat:"cards",currency:"Gift Card",from:10,art:["PS","#2b3a6e"],packs:[[10,10],[20,20],[50,50],[75,75],[100,100]]},
  {id:"xbox-gift-card",name:"Xbox Gift Card",cat:"cards",currency:"Gift Card",from:10,art:["XB","#2e5a34"],packs:[[10,10],[15,15],[25,25],[50,50],[100,100]]},
];
const money = n => "$" + n.toFixed(2);
const gameById = id => GAMES.find(g => g.id === id) || GAMES[0];
