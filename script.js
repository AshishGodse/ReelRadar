const stateSelect = document.getElementById("stateSelect");
const citySelect = document.getElementById("citySelect");
const searchButton = document.getElementById("searchButton");
const resultSection = document.getElementById("resultSection");
const resultTitle = document.getElementById("resultTitle");
const resultSubtitle = document.getElementById("resultSubtitle");
const trendList = document.getElementById("trendList");

const stateCityData = {
  "Andhra Pradesh": ["Hyderabad", "Visakhapatnam"],
  "Arunachal Pradesh": ["Itanagar", "Tawang"],
  "Assam": ["Guwahati", "Dibrugarh"],
  "Bihar": ["Patna", "Gaya"],
  "Chhattisgarh": ["Raipur", "Bilaspur"],
  "Goa": ["Panaji", "Margao"],
  "Gujarat": ["Ahmedabad", "Surat"],
  "Haryana": ["Gurugram", "Faridabad"],
  "Himachal Pradesh": ["Shimla", "Dharamshala"],
  "Jharkhand": ["Ranchi", "Jamshedpur"],
  "Karnataka": ["Bengaluru", "Mysuru"],
  "Kerala": ["Kochi", "Thiruvananthapuram"],
  "Madhya Pradesh": ["Bhopal", "Indore"],
  "Maharashtra": ["Mumbai", "Pune"],
  "Manipur": ["Imphal", "Churachandpur"],
  "Meghalaya": ["Shillong", "Tura"],
  "Mizoram": ["Aizawl", "Lunglei"],
  "Nagaland": ["Kohima", "Dimapur"],
  "Odisha": ["Bhubaneswar", "Cuttack"],
  "Punjab": ["Chandigarh", "Ludhiana"],
  "Rajasthan": ["Jaipur", "Udaipur"],
  "Sikkim": ["Gangtok", "Namchi"],
  "Tamil Nadu": ["Chennai", "Coimbatore"],
  "Telangana": ["Hyderabad", "Warangal"],
  "Tripura": ["Agartala", "Udaipur"],
  "Uttar Pradesh": ["Lucknow", "Varanasi"],
  "Uttarakhand": ["Dehradun", "Nainital"],
  "West Bengal": ["Kolkata", "Darjeeling"]
};

const cityTrends = {
  Hyderabad: ["#HyderabadFoodie", "#CyberabadNights", "#BiryaniLove", "#TechCityVibes"],
  Visakhapatnam: ["#VizagDiaries", "#BeachSunsets", "#SeafoodTrail", "#VizagShopping"],
  Itanagar: ["#ItanagarStyle", "#NorthEastTravel", "#SunriseViews", "#CityWalks"],
  Tawang: ["#TawangTrek", "#MonasteryMoments", "#MountainMagic", "#CloudCity"],
  Guwahati: ["#GuwahatiFood", "#BrahmaputraSunset", "#FashionInGuwahati", "#NEFestival"],
  Dibrugarh: ["#TeaGardenViews", "#DibrugarhDays", "#RiverfrontChill", "#LocalMarkets"],
  Patna: ["#PatnaStreetFood", "#HeritageWalks", "#BiharCulture", "#CityFestivals"],
  Gaya: ["#GayaPilgrimage", "#SpiritualTravel", "#TempleTown", "#LocalCuisine"],
  Raipur: ["#RaipurBuzz", "#ChhattisgarhEvents", "#LocalTrends", "#FoodHunt"],
  Bilaspur: ["#BilaspurBeat", "#WeekendInBilaspur", "#RegionalStyle", "#CityEats"],
  Panaji: ["#GoaBeaches", "#PanajiNights", "#CoastalCuisine", "#BeachFashion"],
  Margao: ["#MargaoMarket", "#GoaCulture", "#FestiveFun", "#FoodByTheSea"],
  Ahmedabad: ["#AmdavadStreets", "#GujaratiFlavors", "#TextileTrail", "#CityEvents"],
  Surat: ["#SuratStyle", "#SilkCity", "#FoodInSurat", "#CityShopping"],
  Gurugram: ["#GurugramNights", "#StartupCity", "#LuxuryLifestyle", "#FoodieGurugram"],
  Faridabad: ["#FaridabadLife", "#LocalMarkets", "#CityFestivals", "#EastDelhiVibes"],
  Shimla: ["#ShimlaSnow", "#HillStationLove", "#MountainMornings", "#CafeCulture"],
  Dharamshala: ["#DharamshalaLife", "#PeaceInTheHills", "#YogaRetreats", "#TeaGardens"],
  Ranchi: ["#RanchiRocks", "#CityTrails", "#WeekendEscape", "#LocalCuisine"],
  Jamshedpur: ["#JamshedpurVibes", "#SteelCity", "#MarketStrolls", "#FoodSpots"],
  Bengaluru: ["#BangaloreLife", "#StartupCulture", "#CafeHopping", "#TechCityTrends"],
  Mysuru: ["#MysoreHeritage", "#PalaceWalks", "#CityLights", "#CulturalFest"],
  Kochi: ["#KochiHarbour", "#KeralaBackwaters", "#StreetArt", "#SeafoodStories"],
  Thiruvananthapuram: ["#TrivandrumTimes", "#BeachSunrise", "#TempleFest", "#CityFlavors"],
  Bhopal: ["#BhopalBuzz", "#LakeCity", "#CultureTrail", "#BhopalEats"],
  Indore: ["#IndoreFoodie", "#SarafaNightMarket", "#CityStyle", "#WeekendPlans"],
  Mumbai: ["#MumbaiCity", "#BollywoodBuzz", "#StreetFoodMumbai", "#MarineDriveMoments"],
  Pune: ["#PuneDiaries", "#CollegeTown", "#CafeCulture", "#WeekendGetaway"],
  Imphal: ["#ImphalLife", "#NEFood", "#LocalMarkets", "#CulturalScenes"],
  Churachandpur: ["#ChuraVibes", "#HillTown", "#NatureEscape", "#LocalFestivals"],
  Shillong: ["#ShillongRains", "#ScenicMeghalaya", "#MusicCity", "#CoffeeScenes"],
  Tura: ["#TuraTrails", "#MeghalayaViews", "#HillMarkets", "#WeekendAdventure"],
  Aizawl: ["#AizawlViews", "#MizoramMountains", "#LocalStyle", "#CultureVibes"],
  Lunglei: ["#LungleiLife", "#HillStationJourney", "#NatureTrails", "#FoodStories"],
  Kohima: ["#KohimaCultural", "#NagalandVibes", "#FestivalSeason", "#HandloomStyle"],
  Dimapur: ["#DimapurNights", "#CityMarkets", "#FoodCulture", "#FlagStreet"],
  Bhubaneswar: ["#BhubaneswarBuzz", "#TempleTrails", "#CityGrowth", "#FoodStops"],
  Cuttack: ["#CuttackLife", "#SilverCity", "#LocalEvents", "#StreetFood"],
  Chandigarh: ["#ChandigarhVibes", "#CityBeautiful", "#GardenCity", "#FoodStreets"],
  Ludhiana: ["#LudhianaLife", "#PunjabStyle", "#LocalFood", "#MarketDays"],
  Jaipur: ["#JaipurDiaries", "#PinkCity", "#HeritageHunt", "#BazaarStyle"],
  Udaipur: ["#UdaipurLakes", "#PalaceViews", "#RoyalVibes", "#SunsetCruise"],
  Gangtok: ["#GangtokViews", "#MountainMarket", "#TeaTrails", "#CloudCity"],
  Namchi: ["#NamchiNature", "#HillCulture", "#Skywalk", "#LocalTaste"],
  Chennai: ["#ChennaiLife", "#MarinaBeach", "#SouthIndianFood", "#CityTracks"],
  Coimbatore: ["#CoimbatoreBuzz", "#TextileTown", "#CafeScenes", "#WeekendTrips"],
  Warangal: ["#WarangalHeritage", "#CityViews", "#LocalMarkets", "#CultureTrail"],
  Agartala: ["#AgartalaLife", "#NorthEastTravel", "#MarketColors", "#FoodSpots"],
  Lucknow: ["#LucknowiZayka", "#HeritageWalk", "#CityCharm", "#FoodStreets"],
  Varanasi: ["#VaranasiGhats", "#SpiritualCity", "#GangesGlow", "#TempleTrails"],
  Dehradun: ["#DehradunDays", "#HillGateway", "#NatureEscape", "#CafeScenes"],
  Nainital: ["#NainitalViews", "#LakeTown", "#HillStationLife", "#SunsetBoats"],
  Kolkata: ["#KolkataCulture", "#HowrahMoments", "#FoodieKolkata", "#LiteraryCity"],
  Darjeeling: ["#DarjeelingTea", "#MountainMornings", "#ToyTrain", "#HillVibes"]
};

function populateStateOptions() {
  const states = Object.keys(stateCityData).sort();
  stateSelect.innerHTML = states.map(
    (state) => `<option value="${state}">${state}</option>`
  ).join("");
}

function populateCityOptions(state) {
  const cities = stateCityData[state] || [];
  citySelect.innerHTML = cities.map(
    (city) => `<option value="${city}">${city}</option>`
  ).join("");
}

function displayTrends(city) {
  const trends = cityTrends[city] || ["#Trend1", "#Trend2", "#Trend3"];
  resultTitle.textContent = `Trending in ${city}`;
  resultSubtitle.textContent = `Sample Instagram-style trending tags for ${city}.`;
  trendList.innerHTML = trends.map(
    (tag) => `<li class="trend-item">${tag}</li>`
  ).join("");
  resultSection.classList.remove("hidden");
}

stateSelect.addEventListener("change", (event) => {
  populateCityOptions(event.target.value);
  resultSection.classList.add("hidden");
});

searchButton.addEventListener("click", () => {
  const selectedCity = citySelect.value;
  if (!selectedCity) {
    return;
  }
  displayTrends(selectedCity);
});

populateStateOptions();
populateCityOptions(stateSelect.value || Object.keys(stateCityData)[0]);
