/* Lecture 6: Earth structure (ported from the Earth Structure Walkthrough page, audited 12 Nov 2026) */
(function(){"use strict";
var $=GEO.$,$$=GEO.$$,shuffle=GEO.shuffle,esc=GEO.esc,sorter=GEO.sorter;
var MUST='<span class="need must">Must know</span>',NICE='<span class="need nice">Good to know</span>',SKIP='<span class="need skip">Skip</span>';
var Q=[
{id:"e1",q:"What does \"Earth structure\" mean?",h:"Think of the biggest scale.",o:["Global composition and layering of the Earth","Deformation features in rocks at outcrop scale","Large-scale interactions of plates","The study of minerals"],e:"Earth structure = global scale, composition and layering. That is this lecture."},
{id:"e2",q:"Which field studies deformation features in rocks, from outcrop to regional scale?",h:"It is the next lecture.",o:["Structural geology","Tectonics","Earth structure","Petrology"],e:"Structural geology = outcrop to regional, deformation features. Tectonics = regional to global, plate interactions."},
{id:"e3",q:"Which field studies large-scale plate interactions, from regional to global scale?",h:"Plates.",o:["Tectonics","Structural geology","Earth structure","Mineralogy"],e:"Tectonics = large-scale plate interactions, regional to global."},
{id:"e4",q:"What are endogenous processes?",h:"Endo = inside.",o:["Internal processes, driven by Earth's internal heat","External processes at the surface","Processes in the atmosphere only","Processes caused only by living organisms"],e:"Endogenous = internal. Exogenous = external."},
{id:"e5",q:"What are exogenous processes?",h:"Exo = outside.",o:["External processes at and above the surface","Internal processes driven by internal heat","Processes in the outer core","Volcanic eruptions only"],e:"Exogenous processes are external, mainly driven by solar heat (and gravity)."},
{id:"e6",q:"What are the three drivers of Earth's dynamics?",h:"One is warm, one pulls down, one spins.",o:["Heat, gravity and rotation","Heat, wind and water","Gravity, tides and magnetism","Rotation, erosion and life"],e:"Heat, gravity and rotation drive Earth's dynamics."},
{id:"e7",q:"Which heat source is external?",h:"It comes from space.",o:["Solar energy","Primordial heat","Radiogenic heat","Heat from the core"],e:"Solar energy is the only external source. Primordial and radiogenic heat are internal."},
{id:"e8",q:"What is primordial heat?",h:"Primordial = from the very beginning.",o:["Heat left over from the formation of the Earth","Heat from the decay of K, Th and U","Heat from the Sun","Heat from friction between plates"],e:"Primordial heat is left from Earth's formation (accretion) and is still stored inside."},
{id:"e9",q:"What is radiogenic heat?",h:"Radio-active.",o:["Heat from the decay of radioactive elements","Heat left from the formation of the Earth","Heat from the Sun","Heat from the magnetic field"],e:"Radiogenic heat comes from radioactive decay, mainly of K, Th and U."},
{id:"e10",q:"Which elements are the main sources of radiogenic heat?",h:"Potassium, thorium, uranium.",o:["K, Th and U","Fe, Ni and S","Si, O and Al","Na, Ca and Mg"],e:"Potassium (K), thorium (Th) and uranium (U)."},
{id:"e11",q:"What does Earth's internal heat control?",h:"Processes deep inside.",o:["Endogenous processes: material movement, plate tectonics, magmatism, metamorphism","Climate and weather","Weathering and erosion","Biological activity"],e:"Internal heat → endogenous processes. Solar heat → exogenous processes."},
{id:"e12",q:"What does solar heat mainly control?",h:"Everything at the surface.",o:["Exogenous processes: climate, weather, ocean circulation, winds, weathering, erosion","Plate tectonics","Magmatism and metamorphism","The magnetic field"],e:"Solar heat drives exogenous processes, including biological activity and evaporation."},
{id:"e13",y:1,q:"Why is the Earth layered (dense core, lighter crust)?",h:"Which driver pulls things down?",o:["Gravity: dense materials sink and light (buoyant) materials rise","Rotation throws heavy material outward","The Sun heats the surface layers","The magnetic field pulls iron to the surface"],e:"Gravity sorts material by density. That is why the heavy Fe-Ni core is in the middle."},
{id:"e14",q:"Which driver affects the atmosphere, ocean currents and the outer core?",h:"The Earth spins.",o:["Rotation","Gravity","Radiogenic heat","Primordial heat"],e:"Rotation affects winds, ocean currents and the outer core."},
{id:"e15",q:"Which exogenous processes does gravity drive?",h:"Things falling and moving downhill.",o:["Erosion and transport (e.g. rockfalls, landslides)","Magmatism","Metamorphism","The geodynamo"],e:"Gravity drives exogenous processes such as erosion and transport."},
{id:"e16",q:"What does the geothermal gradient describe?",h:"Remember lecture 5.",o:["Temperature rises with depth","Temperature falls with depth","Pressure falls with depth","Density falls with depth"],e:"Temperature rises with depth, roughly 25 to 30 °C per km (lecture 5)."},
{id:"e17",fol:1,q:"What are the three chemical (compositional) layers of the Earth?",h:"Defined by what they are made of.",o:["Crust, mantle, core","Lithosphere, asthenosphere, mesosphere","Outer core, inner core, mantle","Geosphere, hydrosphere, atmosphere"],e:"Crust, mantle and core reflect chemical composition. The other layer names are physical layers or spheres."},
{id:"e18",fol:1,q:"How thick is the crust?",h:"A wide range: thin under oceans, thick under continents.",o:["5 to 70 km","500 to 700 km","About 2900 km","About 12 km"],e:"The crust is 5 to 70 km thick."},
{id:"e19",fol:1,q:"What is the crust made of?",h:"From basalt to granite.",o:["Silicate, basaltic to granitic","Fe-Ni alloy","Only peridotite","Only limestone"],e:"Crust: silicate composition, from basaltic (oceanic) to granitic (continental)."},
{id:"e20",fol:1,q:"What is the mantle made of?",h:"Ultramafic rock.",o:["Silicate, peridotitic (ultramafic)","Fe-Ni alloy","Granitic","Only basalt"],e:"The mantle is silicate, peridotitic and ultramafic."},
{id:"e21",fol:1,q:"What is the core made of?",h:"Two metals.",o:["Fe-Ni alloy (iron and nickel)","Peridotite","Granite","Basalt"],e:"Fe-Ni alloy. The teacher added minor S, O and Si."},
{id:"e22",fol:1,q:"What is the boundary between the crust and the mantle called?",h:"Named after a Croatian scientist.",o:["Mohorovičić discontinuity (Moho)","Gutenberg discontinuity","Asthenosphere boundary","Geodynamo"],e:"The Moho is the crust/mantle boundary, about 5 to 70 km deep."},
{id:"e23",fol:1,q:"What is the boundary between the mantle and the core called?",h:"The deep one.",o:["Gutenberg discontinuity","Mohorovičić discontinuity (Moho)","Lithosphere base","Mesosphere top"],e:"The Gutenberg discontinuity is the core/mantle boundary at about 2900 km."},
{id:"e24",fol:1,q:"About how deep is the Moho?",h:"Same range as the crust thickness.",o:["About 5 to 70 km","About 2900 km","About 670 km","About 6378 km"],e:"The Moho is at the base of the crust, about 5 to 70 km deep."},
{id:"e25",fol:1,q:"About how deep is the Gutenberg discontinuity?",h:"Almost 3000 km.",o:["About 2900 km","About 35 km","About 670 km","About 5 to 70 km"],e:"About 2900 km. (670 km is a video-only boundary inside the mantle.)"},
{id:"e26",fol:1,q:"What is the Earth's radius (total depth to the centre)?",h:"Four digits.",o:["6378 km","637 km","2900 km","12 km"],e:"6378 km."},
{id:"e27",fol:1,y:1,q:"Why does the depth of the Moho range from about 5 to 70 km?",h:"What is above the Moho?",o:["The crust varies in thickness: thin oceanic crust, thick continental crust","The Moho moves up and down every day","The measurements are inaccurate","The mantle is liquid and sloshes around"],e:"The Moho is the base of the crust, and continental crust is much thicker than oceanic crust."},
{id:"e28",q:"How deep is the deepest borehole?",h:"Not even to the Moho.",o:["About 12 km, never reaching the Moho","About 70 km, reaching the Moho","About 2900 km, reaching the core","About 200 m"],e:"About 12 km. No borehole has reached the mantle, so we need indirect methods."},
{id:"e29",q:"What are xenoliths?",h:"Xeno = foreign; carried by magma.",o:["Fragments of other (deeper) rock carried up inside magma","Pieces of oceanic crust pushed onto land","Fragments of meteorites","Crystals grown in a laboratory"],e:"Xenoliths are foreign rock pieces carried up in magma, giving samples from depth."},
{id:"e30",q:"Which xenoliths are the classic examples?",h:"One holds diamonds.",o:["Peridotite (dunite) in basalt, and diamond-bearing eclogite","Granite in sandstone","Limestone in marble","Gold in quartz"],e:"Peridotite (dunite) xenoliths in basalt and diamond-bearing eclogite xenoliths."},
{id:"e31",q:"What are ophiolites?",h:"From the ocean floor, now on land.",o:["Pieces of oceanic crust exposed on land","Xenoliths from the core","Meteorites","Deep-sea sediments only"],e:"Ophiolites are pieces of oceanic crust exposed on land."},
{id:"e32",q:"What process brings ophiolites onto land?",h:"Tectonic forces push it up onto the continent.",o:["Obduction: tectonic forces push oceanic crust up onto continental crust","Erosion","Evaporation","Weathering"],e:"Obduction. Tectonic forces push slices of oceanic crust (even mantle) onto the continent."},
{id:"e33",y:1,q:"Why do chondritic meteorites tell us about Earth's composition?",h:"Same starting material.",o:["They formed from the same solar nebula material as the Earth, so they have the same composition","They fell from the Earth's core","They are made of granite","They are younger than the Earth"],e:"Earth and chondritic meteorites formed from the same material. Asteroids are not layered, so they show Earth's average composition."},
{id:"e34",q:"How do laboratory experiments help us understand the interior?",h:"Squeeze and heat.",o:["They show how rocks and minerals behave at high pressure and temperature","They date the age of oceans","They record earthquakes","They map outcrops"],e:"Machines recreate the high P and T of the interior."},
{id:"e35",q:"What is geochemical and geophysical modelling?",h:"Maths.",o:["Using mathematical formulas to calculate properties at high pressure and temperature","Drawing geological maps","Collecting meteorites","Drilling boreholes"],e:"Mathematical formulas calculate chemical and physical properties under high P and T."},
{id:"e36",q:"Which of these is NOT one of the ways we know the chemical layers?",h:"Three of them really are used.",o:["Weather forecasts","Meteorite composition","Laboratory experiments","Sampling and analysing rocks"],e:"The four ways: rock mapping and sampling, meteorites, lab experiments, modelling."},
{id:"e37",fol:1,q:"What is the correct order of the physical layers, from the surface down?",h:"Lazy Ants March Over Ice.",o:["Lithosphere, asthenosphere, mesosphere, outer core, inner core","Asthenosphere, lithosphere, mesosphere, inner core, outer core","Lithosphere, mesosphere, asthenosphere, outer core, inner core","Crust, lithosphere, mantle, asthenosphere, core"],e:"Lithosphere (rigid), asthenosphere (plastic), mesosphere (more rigid), outer core (liquid), inner core (rigid)."},
{id:"e38",fol:1,q:"What do the physical (rheological) layers reflect?",h:"How they behave.",o:["Mechanical behaviour: rigid, plastic or liquid","Chemical composition","Age","Colour"],e:"Physical layers = mechanical (rheological) behaviour. Chemical layers = composition."},
{id:"e39",fol:1,q:"Which describes the lithosphere?",h:"The plates.",o:["Rigid; crust plus the uppermost mantle","Plastic; upper mantle","Liquid; outer core","Rigid; crust only"],e:"The lithosphere is rigid and includes the crust and the uppermost mantle."},
{id:"e40",fol:1,q:"Which describes the asthenosphere?",h:"The plates move on top of it.",o:["Plastic (very viscous liquid), upper mantle","Rigid, crust plus uppermost mantle","Liquid, outer core","Rigid, lower mantle"],e:"The asthenosphere is plastic and is in the upper mantle."},
{id:"e41",fol:1,q:"Which describes the mesosphere?",h:"Lower mantle.",o:["Lower mantle, more rigid than the asthenosphere","Upper mantle, plastic","Liquid part of the core","Crust plus uppermost mantle"],e:"The mesosphere is the lower mantle and is more rigid than the asthenosphere."},
{id:"e42",fol:1,q:"Which physical layer is liquid?",h:"It makes the magnetic field.",o:["Outer core","Inner core","Asthenosphere","Mesosphere"],e:"The outer core is liquid Fe-Ni."},
{id:"e43",fol:1,y:1,q:"The inner and outer core have the same composition. Why is the inner core rigid?",h:"Deeper means more of something.",o:["Because of the higher pressure","Because it is colder","Because it is made of a different element","Because it is made of silicate"],e:"The inner core is rigid because of the higher pressure at the centre of the Earth."},
{id:"e44",fol:1,q:"How is the lithosphere different from the crust?",h:"It goes a bit deeper.",o:["The lithosphere is the crust plus the uppermost mantle","The lithosphere is only the crust","The lithosphere is only the upper mantle","The lithosphere is the whole mantle"],e:"Lithosphere = crust + uppermost mantle. So its base is already peridotite."},
{id:"e45",q:"On which layer do the tectonic plates slide?",h:"The plastic one.",o:["Asthenosphere","Mesosphere","Outer core","Inner core"],e:"The rigid lithospheric plates slide on the plastic asthenosphere."},
{id:"e46",fol:1,q:"Which of these is a chemical layer?",h:"Defined by composition.",o:["Mantle","Lithosphere","Asthenosphere","Mesosphere"],e:"Chemical layers: crust, mantle, core. The others are physical layers."},
{id:"e47",fol:1,q:"Which of these is NOT a chemical layer?",h:"Which one is defined by behaviour?",o:["Asthenosphere","Crust","Mantle","Core"],e:"The asthenosphere is a physical layer (plastic)."},
{id:"e48",q:"What causes seismic waves?",h:"The ground shakes.",o:["Earthquakes","The magnetic field","Ocean tides","Solar heat"],e:"Seismic waves develop because of earthquakes."},
{id:"e49",q:"What does the speed of seismic waves depend on?",h:"Two material properties.",o:["The rigidity and density of the material","The colour of the rock","The time of day","The strength of the magnetic field"],e:"Speed depends on rigidity and density, and differs in solids and liquids."},
{id:"e50",q:"What is mantle tomography?",h:"A map made from wave speeds.",o:["Mapping regions of low and high seismic wave velocity in the mantle","Drilling into the mantle","Dating mantle rocks","Measuring the magnetic field"],e:"Mantle tomography maps low and high velocity regions using seismic waves."},
{id:"e51",q:"Which two methods tell us about the physical layers?",h:"Waves and a compass.",o:["Seismology and the magnetic field","Meteorites and drilling","Mining and mapping","Weather and tides"],e:"Seismology and the magnetic field."},
{id:"e52",q:"How do the magnetic poles relate to the geographic poles?",h:"Close, but not fixed.",o:["They roughly align, but they move (polar wander) and can reverse","They are exactly the same and never move","They are on the equator","They are opposite to each other at all times"],e:"Magnetic poles roughly align with the geographic poles and move over time."},
{id:"e53",y:1,q:"What generates Earth's magnetic field?",h:"Moving liquid metal.",o:["Electric currents in the moving liquid Fe-Ni outer core (geodynamo)","A solid magnet in the inner core","Iron minerals in the crust","The Sun"],e:"The liquid Fe-Ni outer core moves and creates electric currents, which generate the field."},
{id:"e54",y:1,q:"Why is the magnetic field evidence that the outer core is liquid?",h:"What does a dynamo need?",o:["A geodynamo needs moving, conducting liquid metal to create electric currents","Solid rock is always magnetic","Liquids block magnetic fields","Liquids are hotter than solids"],e:"Only moving liquid metal can make the currents that generate the field."},
{id:"e55",x:1,q:"Which seismic waves cannot pass through liquids?",h:"Shear waves.",o:["S waves (secondary, shear)","P waves (primary)","Both P and S waves","Neither"],e:"Video extra: S waves only pass through solids. P waves pass through solids, liquids and gases."},
{id:"e56",x:1,q:"What does the disappearance of S waves at the core/mantle boundary show?",h:"S waves can't cross a liquid.",o:["The outer core is liquid","The inner core is liquid","The mantle is liquid","The crust is thin"],e:"Video extra: no S waves pass the core, so the outer core is liquid."},
{id:"e57",x:1,q:"Which seismic waves pass through solids, liquids and gases?",h:"The faster, primary ones.",o:["P waves","S waves","Neither","Only surface waves"],e:"Video extra: P (primary, push) waves travel through everything."},
{id:"e58",fol:1,q:"Over what depth range does the core lie?",h:"From Gutenberg to the centre.",o:["2900 to 6378 km","About 30 to 2900 km","5 to 70 km","670 to 2900 km"],e:"The core goes from 2900 km down to the centre at 6378 km."},
{id:"e59",q:"What is the approximate density of the core?",h:"About 10 times water.",o:["About 10 to 13 g/cm³","About 2.7 g/cm³","About 3.3 to 5.5 g/cm³","About 1 g/cm³"],e:"The core is very dense, about 10 to 13 g/cm³."},
{id:"e60",q:"How do we study the core?",h:"Can we get a piece of it?",o:["Experiments and modelling, because there are no samples","Samples from boreholes","Xenoliths from volcanoes","Ophiolites"],e:"No core samples exist. It is studied through experiments and modelling (plus meteorites)."},
{id:"e61",fol:1,q:"Over what depth range does the mantle lie?",h:"From below the crust to Gutenberg.",o:["About 30 to 2900 km","2900 to 6378 km","0 to 30 km","670 to 6378 km"],e:"The mantle is about 30 to 2900 km deep."},
{id:"e62",q:"What is the approximate density of the mantle?",h:"Between the crust and the core.",o:["About 3.3 to 5.5 g/cm³","About 10 to 13 g/cm³","About 2.7 g/cm³","About 1 g/cm³"],e:"The mantle is about 3.3 to 5.5 g/cm³."},
{id:"e63",q:"Which part of the mantle do we have samples from?",h:"Only the very top.",o:["Only the uppermost (lithospheric) part","The whole mantle","Only the mesosphere","None at all"],e:"Samples only from the uppermost, lithospheric mantle (via xenoliths and ophiolites)."},
{id:"e64",q:"Which physical layers are inside the mantle?",h:"Three of the five.",o:["Mesosphere, asthenosphere and the lower part of the lithosphere","Outer and inner core","Only the lithosphere","Only the crust"],e:"The mantle contains the mesosphere, the asthenosphere and the lithospheric mantle."},
{id:"e65",q:"Where is oceanic crust formed?",h:"Under the sea, where plates split.",o:["At mid-ocean ridges, by mantle melting","Under mountain belts","At the Gutenberg discontinuity","In the outer core"],e:"Oceanic crust forms at mid-ocean ridges where the mantle melts."},
{id:"e66",q:"What is oceanic crust made of?",h:"Basaltic.",o:["Basalt and gabbro, plus deep oceanic sediments","Granite and gneiss","Peridotite only","All igneous, metamorphic and sedimentary rocks"],e:"Oceanic crust is basaltic: basalt and gabbro with deep oceanic sediments on top."},
{id:"e67",fol:1,q:"How thick is oceanic crust?",h:"Thin. Use the official value.",o:["5 to 7 km","10 to 11 km","About 35 km","About 70 km"],e:"5 to 7 km is the official value. The teacher said 10 to 11 km aloud once, but 5 to 7 km is the safer answer."},
{id:"e68",q:"What is the density of oceanic crust?",h:"Denser than continental crust.",o:["About 3 g/cm³","About 2.7 g/cm³","About 10 to 13 g/cm³","About 1 g/cm³"],e:"Oceanic crust is dense, about 3 g/cm³."},
{id:"e69",q:"How old can oceanic crust be?",h:"Young.",o:["Up to about 200 million years","Up to billions of years","Only a few hundred years","Exactly 3.5 billion years"],e:"Oceanic crust is young, up to about 200 million years."},
{id:"e70",q:"How old is continental crust?",h:"Old, and very variable.",o:["Various ages, up to billions of years","Never older than 200 million years","All exactly the same age","Less than a million years"],e:"Continental crust has various ages up to billions of years (oldest about 3.5 billion years, in Canada)."},
{id:"e71",q:"What is continental crust made of?",h:"Much more complex than oceanic crust.",o:["All types of igneous, metamorphic and sedimentary rocks","Only basalt and gabbro","Only peridotite","Fe-Ni alloy"],e:"Continental crust is made of all types of igneous, metamorphic and sedimentary rocks."},
{id:"e72",fol:1,q:"How thick is continental crust on average?",h:"Thicker than oceanic.",o:["About 35 km","5 to 7 km","About 2900 km","About 670 km"],e:"Continental crust averages 35 km."},
{id:"e73",q:"What is the density of continental crust?",h:"Low, so it floats.",o:["About 2.7 g/cm³ (buoyant)","About 3 g/cm³","About 3.3 to 5.5 g/cm³","About 10 to 13 g/cm³"],e:"Continental crust is buoyant, about 2.7 g/cm³."},
{id:"e74",y:1,q:"Why does continental crust float higher on the mantle than oceanic crust?",h:"Think about density.",o:["It has lower density (it is buoyant)","It is thinner","It is younger","It is made of metal"],e:"Lower density (about 2.7 vs about 3 g/cm³) makes continental crust buoyant."},
{id:"e75",y:1,q:"Why is continental crust rarely dragged down into the mantle?",h:"Same reason it floats.",o:["It is buoyant (low density), so it floats on the mantle","It is too hot","It is liquid","It is magnetic"],e:"Buoyant continental crust floats, which is also why land sits on continental crust."},
{id:"e76",q:"Where is the youngest oceanic crust?",h:"Where it is born.",o:["At the mid-ocean ridges","Next to the continents","Under mountain belts","In the middle of continents"],e:"New crust forms at the ridges, so it is youngest there and older towards the continents."},
{id:"e77",q:"Which is the correct order of oceanic crust layers, from the sea floor down?",h:"Sediments on top, mantle at the base.",o:["Deep-sea sediments, pillow lavas, sheeted dykes, gabbro, (Moho), peridotite","Gabbro, pillow lavas, deep-sea sediments, sheeted dykes, (Moho), peridotite","Pillow lavas, deep-sea sediments, gabbro, sheeted dykes, (Moho), peridotite","Peridotite, gabbro, sheeted dykes, pillow lavas, (Moho), deep-sea sediments"],e:"From the lecture's cross-section: sediments, pillow lavas, sheeted dykes, gabbro, then the Moho and mantle peridotite."},
{id:"e78",q:"What is an Earth system?",h:"Spheres that interact.",o:["Interconnected spheres that constantly interact through the flow of matter and energy","A single layer of the Earth","A group of tectonic plates","A type of rock"],e:"Physical, chemical and biological subsystems interacting through matter and energy flow."},
{id:"e79",q:"Which are the five spheres of the Earth system?",h:"Great Hippos Can't Always Bathe.",o:["Geosphere, hydrosphere, cryosphere, atmosphere, biosphere","Lithosphere, asthenosphere, mesosphere, atmosphere, biosphere","Crust, mantle, core, atmosphere, hydrosphere","Geosphere, lithosphere, hydrosphere, mesosphere, biosphere"],e:"Geosphere, hydrosphere, cryosphere, atmosphere, biosphere."},
{id:"e80",q:"Which sphere is all frozen water?",h:"Cryo = cold.",o:["Cryosphere","Hydrosphere","Atmosphere","Biosphere"],e:"The cryosphere: glaciers, ice caps, ice sheets, permafrost, sea ice."},
{id:"e81",q:"Which sphere is all water on, within and above the Earth's surface?",h:"Hydro = water.",o:["Hydrosphere","Cryosphere","Geosphere","Atmosphere"],e:"The hydrosphere, including groundwater and atmospheric water vapour."},
{id:"e82",q:"Which sphere is all living organisms and their ecosystems?",h:"Bio = life.",o:["Biosphere","Geosphere","Hydrosphere","Cryosphere"],e:"The biosphere: plants, animals, fungi, protists, bacteria, archaea."},
{id:"e83",q:"Which sphere is the solid Earth: rocks, minerals and the processes that shape them?",h:"Geo = Earth.",o:["Geosphere","Atmosphere","Biosphere","Hydrosphere"],e:"The geosphere is the solid Earth."},
{id:"e84",q:"What is the atmosphere?",h:"Gas.",o:["The gaseous envelope surrounding the Earth","All frozen water","The rigid outer layer","All living things"],e:"The atmosphere is the gaseous envelope around the Earth."},
{id:"e85",q:"Which of these is NOT one of the five Earth-system spheres?",h:"One of them is a physical layer.",o:["Lithosphere","Hydrosphere","Cryosphere","Biosphere"],e:"The lithosphere is a physical layer of the solid Earth, not one of the five spheres."},
{id:"e86",q:"Permafrost belongs to which sphere?",h:"It is frozen.",o:["Cryosphere","Atmosphere","Biosphere","Geosphere only"],e:"Permafrost is frozen ground: cryosphere."},
{id:"e87",q:"On the worksheet, which rock goes with the continental crust?",h:"Light, felsic.",o:["Granite","Basalt","Peridotite","Ni-Fe alloy"],e:"Granite = continental crust. Basalt = oceanic crust. Peridotite = mantle. Ni-Fe alloy = core."},
{id:"e88",q:"On the worksheet, which rock goes with the oceanic crust?",h:"Dark, mafic.",o:["Basalt","Granite","Peridotite","Ni-Fe alloy"],e:"Basalt (with gabbro) makes the oceanic crust."},
{id:"e89",q:"On the worksheet, which word describes the asthenosphere?",h:"Not solid, not liquid.",o:["Plastic","Rigid","Liquid","Ni-Fe alloy"],e:"The asthenosphere is plastic. The lithosphere is rigid, the outer core liquid."},
{id:"e90",fol:1,q:"Which layer is the peridotite on the worksheet?",h:"Ultramafic.",o:["Mantle","Core","Oceanic crust","Continental crust"],e:"Peridotite is the rock of the mantle."}
];
var CARDS=[
{n:"Crust",g:"Chemical layer",d:"Surface to the Moho, 5 to 70 km thick",s:"Rigid (top part of the lithosphere)",c:"Silicate, basaltic to granitic",k:"Uppermost layer; oceanic or continental",w:["d","c"]},
{n:"Mantle",g:"Chemical layer",d:"About 30 to 2900 km",s:"Mostly solid; holds the asthenosphere and mesosphere",c:"Silicate, peridotite (ultramafic)",k:"3.3 to 5.5 g/cm³; samples only from the top",w:["d","c"]},
{n:"Core",g:"Chemical layer",d:"2900 to 6378 km",s:"Outer liquid, inner rigid",c:"Fe-Ni alloy",k:"10 to 13 g/cm³; no samples; makes the magnetic field",w:["d","c"]},
{n:"Lithosphere",g:"Physical layer",d:"The outermost physical layer",s:"Rigid",c:"Crust + uppermost mantle",k:"Forms the tectonic (lithospheric) plates",w:["s","c"]},
{n:"Asthenosphere",g:"Physical layer",d:"Upper mantle, below the lithosphere",s:"Plastic (very viscous liquid)",c:"Mantle peridotite",k:"The plates slide on it",w:["s","k"]},
{n:"Mesosphere",g:"Physical layer",d:"Lower mantle",s:"More rigid than the asthenosphere",c:"Mantle peridotite",k:"Poorly known; inferred from seismology and modelling",w:["d","s"]},
{n:"Outer core",g:"Physical layer",d:"From about 2900 km",s:"Liquid",c:"Fe-Ni alloy",k:"Geodynamo: generates the magnetic field",w:["s","k"]},
{n:"Inner core",g:"Physical layer",d:"The centre, down to 6378 km",s:"Rigid, because of pressure",c:"Fe-Ni alloy (same as the outer core)",k:"Same composition as the outer core, different behaviour",w:["d","s"]},
{n:"Moho",g:"Boundary",d:"About 5 to 70 km",s:"Crust / mantle boundary",c:"Mohorovičić discontinuity",k:"Never reached by drilling (deepest hole ~12 km)",w:["d","s"]},
{n:"Gutenberg discontinuity",g:"Boundary",d:"About 2900 km",s:"Mantle / core boundary",c:"Core/mantle boundary",k:"Where the liquid outer core begins",w:["d","s"]},
{n:"Oceanic crust",g:"Crust type",d:"Thin, 5 to 7 km",s:"Dense, about 3 g/cm³",c:"Basalt and gabbro + deep oceanic sediments",k:"Formed at mid-ocean ridges; up to ~200 million years old",w:["c","k"]},
{n:"Continental crust",g:"Crust type",d:"Thick, average 35 km",s:"Buoyant, about 2.7 g/cm³",c:"All igneous, metamorphic and sedimentary rocks",k:"Old: up to billions of years",w:["d","k"]}
];
var VOC=[
["Scales & dynamics","Earth structure","The global composition and layering of the Earth. This lecture."],
["Scales & dynamics","Tectonics","Large-scale interactions of plates, from regional to global scale. Next lecture."],
["Scales & dynamics","Structural geology","The study of deformation features in rocks, from outcrop to regional scale. Next lecture."],
["Scales & dynamics","Dynamic system","Earth constantly changes; all its parts are interconnected."],
["Scales & dynamics","Endogenous","Internal processes, driven by Earth's internal heat (e.g. plate tectonics, magmatism)."],
["Scales & dynamics","Exogenous","External processes at and above the surface, driven mainly by solar heat (e.g. weathering, erosion)."],
["Scales & dynamics","Outcrop","A place where rock is exposed at the surface and can be studied or sampled."],
["Scales & dynamics","Deformation","Change of shape of rocks: folding, breaking, bending (studied in structural geology)."],
["Heat & drivers","Solar energy","Heat from the Sun. The only external heat source. Drives exogenous processes."],
["Heat & drivers","Primordial heat","Heat left over from the formation of the Earth (accretion). Internal."],
["Heat & drivers","Radiogenic heat","Heat from the decay of radioactive elements, mainly K, Th, U. Internal."],
["Heat & drivers","Radioactive decay","Unstable atoms (K, Th, U) breaking down and releasing heat."],
["Heat & drivers","K, Th, U","Potassium, thorium, uranium: the main heat-producing radioactive elements."],
["Heat & drivers","Accretion","The growth of the Earth from colliding material; its heat is the primordial heat. (recording)"],
["Heat & drivers","Geothermal gradient","Temperature rise with depth, roughly 25–30 °C per km."],
["Heat & drivers","Gravity","Pulls dense material down and lets light material rise; drives erosion and transport."],
["Heat & drivers","Buoyant","Less dense than the material around it, so it floats or rises."],
["Heat & drivers","Rotation","Earth spinning on its axis; affects winds, ocean currents and the outer core."],
["Heat & drivers","Plate tectonics","Movement of the rigid lithospheric plates over the asthenosphere. Endogenous."],
["Heat & drivers","Magmatism","Formation, movement and eruption of magma. Endogenous."],
["Heat & drivers","Metamorphism","Change of solid rock by heat and pressure. Endogenous."],
["Heat & drivers","Weathering","Breakdown of rock at the surface. Exogenous."],
["Heat & drivers","Erosion","Removal of weathered material by water, wind, ice or gravity. Exogenous."],
["Heat & drivers","Transport","Movement of sediment away from where it eroded. Exogenous."],
["Heat & drivers","Evaporation","Water turning into vapour, driven by solar heat. Exogenous."],
["Heat & drivers","Ocean circulation","Large-scale movement of ocean water; driven by solar heat and rotation."],
["Chemical layers","Chemical (compositional) layers","Layers defined by what they are made of: crust, mantle, core."],
["Chemical layers","Crust","Uppermost layer, 5–70 km thick, silicate (basaltic to granitic)."],
["Chemical layers","Mantle","Middle layer, about 30–2900 km, silicate, peridotitic (ultramafic)."],
["Chemical layers","Core","Innermost layer, 2900–6378 km, Fe-Ni alloy."],
["Chemical layers","Discontinuity","A boundary between layers where the properties (and seismic wave speeds) change sharply."],
["Chemical layers","Moho (Mohorovičić discontinuity)","The crust/mantle boundary, about 5–70 km deep."],
["Chemical layers","Gutenberg discontinuity","The core/mantle boundary, about 2900 km deep."],
["Chemical layers","Earth's radius","Total depth from the surface to the centre: 6378 km."],
["Chemical layers","Silicate","Made of silicon and oxygen (with metals). The crust and mantle are silicate."],
["Chemical layers","Basaltic","With the composition of basalt (mafic). Typical of oceanic crust."],
["Chemical layers","Granitic","With the composition of granite (felsic). Typical of continental crust."],
["Chemical layers","Peridotitic","With the composition of peridotite. Typical of the mantle."],
["Chemical layers","Ultramafic","Very low in silica, very rich in Mg and Fe. The mantle is ultramafic."],
["Chemical layers","Fe-Ni alloy","A mixture of iron and nickel metal. The core is made of it."],
["Chemical layers","Density","Mass per volume (g/cm³). Dense material sinks."],
["Physical layers","Physical (rheological) layers","Layers defined by mechanical behaviour (rigid, plastic, liquid): lithosphere, asthenosphere, mesosphere, outer core, inner core."],
["Physical layers","Rheology / rheological","How a material deforms and flows."],
["Physical layers","Mechanical behaviour","Whether a layer acts rigid, plastic or liquid."],
["Physical layers","Rigid","Stiff; does not flow. Lithosphere, mesosphere (more rigid), inner core."],
["Physical layers","Plastic","Deforms and flows slowly without breaking. Asthenosphere."],
["Physical layers","Viscous","Thick and slow-flowing, like honey. The asthenosphere is a very viscous liquid."],
["Physical layers","Liquid","Flows freely. The outer core."],
["Physical layers","Lithosphere","Rigid outer layer: crust + uppermost mantle."],
["Physical layers","Tectonic (lithospheric) plates","The pieces of the lithosphere that move around the surface."],
["Physical layers","Asthenosphere","Plastic layer of the upper mantle; the plates slide on it."],
["Physical layers","Mesosphere","Lower mantle; more rigid than the asthenosphere."],
["Physical layers","Upper mantle","The upper part of the mantle, holding the asthenosphere."],
["Physical layers","Lower mantle","The deeper part of the mantle: the mesosphere."],
["Physical layers","Lithospheric mantle","The uppermost mantle, part of the lithosphere. The only mantle we have samples of."],
["Physical layers","Outer core","Liquid Fe-Ni layer; generates the magnetic field."],
["Physical layers","Inner core","Rigid Fe-Ni centre; solid because of the pressure."],
["Evidence & methods","Geological mapping","Recording which rocks are where, on a map."],
["Evidence & methods","Sampling","Collecting rock pieces from outcrops, drill cores or mines for analysis."],
["Evidence & methods","Drilling / borehole","Making a deep hole to sample rock. The deepest is about 12 km."],
["Evidence & methods","Mining","Digging for resources; mines reach only a few km deep."],
["Evidence & methods","Xenolith","A fragment of foreign (deeper) rock carried up inside magma."],
["Evidence & methods","Ophiolite","A piece of oceanic crust exposed on land."],
["Evidence & methods","Obduction","Tectonic forces pushing oceanic crust up onto continental crust (makes ophiolites)."],
["Evidence & methods","Meteorite","A rock from space: a fragment of an asteroid that landed on Earth."],
["Evidence & methods","Asteroid","A small rocky body orbiting the Sun. Not layered like the Earth."],
["Evidence & methods","Chondritic meteorite","A meteorite made from the same material as the Earth, so with the same composition."],
["Evidence & methods","Solar nebula","The cloud of gas and dust from which the Sun, Earth and meteorites formed."],
["Evidence & methods","Laboratory experiments","Recreating the high pressure and temperature of the interior to see how rocks behave."],
["Evidence & methods","Geochemical / geophysical modelling","Using mathematical formulas to calculate properties deep inside the Earth."],
["Evidence & methods","Seismology","The study of seismic waves."],
["Evidence & methods","Seismic wave","A wave made by an earthquake. Its speed depends on rigidity and density."],
["Evidence & methods","Earthquake","Sudden shaking of the Earth that sends out seismic waves."],
["Evidence & methods","Seismic station","An instrument site that records seismic waves. (recording)"],
["Evidence & methods","Mantle tomography","A map of the mantle made from regions of low and high seismic wave velocity."],
["Evidence & methods","Magnetic field","The field around the Earth that a compass detects. Made in the outer core."],
["Evidence & methods","Magnetic poles","Where the field points; roughly aligned with the geographic poles."],
["Evidence & methods","Polar wander","The movement of the magnetic poles over time."],
["Evidence & methods","Pole reversal","When the magnetic north and south poles swap. (recording)"],
["Evidence & methods","Geodynamo","Moving liquid Fe-Ni in the outer core makes electric currents, which generate the magnetic field."],
["Crust","Oceanic crust","Thin (5–7 km), dense (~3 g/cm³), young (up to ~200 million years), basaltic crust made at mid-ocean ridges."],
["Crust","Continental crust","Thick (~35 km), buoyant (~2.7 g/cm³), old (up to billions of years), made of all rock types."],
["Crust","Mid-ocean ridge","An underwater mountain chain where the mantle melts and new oceanic crust forms."],
["Crust","Mantle melting","Partial melting of the mantle that makes the magma for new oceanic crust."],
["Crust","Deep oceanic sediments","Fine sediments covering the oceanic crust on the deep sea floor."],
["Crust","Pillow lava","Rounded basalt lava formed when it erupts under water; part of oceanic crust. (recording)"],
["Crust","Sheeted dykes","Vertical sheets of basalt that fed magma up to the sea floor; part of oceanic crust. (recording)"],
["Crust","Bohemian Massif","The old crust of Czechia, mostly about 300–600 million years old. (recording)"],
["Rocks & materials","Granite","Light, coarse-grained felsic rock. Continental crust."],
["Rocks & materials","Basalt","Dark, fine-grained mafic volcanic rock. Oceanic crust."],
["Rocks & materials","Gabbro","Dark, coarse-grained mafic rock (the coarse version of basalt). Oceanic crust."],
["Rocks & materials","Peridotite","Dark green ultramafic rock of olivine and pyroxene. The mantle."],
["Rocks & materials","Dunite","A peridotite made almost only of olivine. Found as xenoliths in basalt."],
["Rocks & materials","Eclogite","High-pressure rock (garnet + green pyroxene). Some xenoliths of it carry diamonds."],
["Rocks & materials","Diamond","Carbon formed at very high pressure deep in the Earth."],
["Earth systems","Earth system","Interconnected spheres that constantly exchange matter and energy."],
["Earth systems","Geosphere","The solid Earth: rocks, minerals and the processes that shape them."],
["Earth systems","Hydrosphere","All water on, within and above the surface (oceans, rivers, groundwater, water vapour)."],
["Earth systems","Cryosphere","All frozen water: glaciers, ice caps, ice sheets, permafrost, sea ice."],
["Earth systems","Atmosphere","The gaseous envelope surrounding the Earth."],
["Earth systems","Biosphere","All living organisms and the ecosystems they form."],
["Earth systems","Permafrost","Ground that stays frozen all year. Cryosphere."],
["Earth systems","Groundwater","Water stored underground in soil and rock. Hydrosphere."],
["Earth systems","Ecosystem","Living organisms interacting with each other and their environment."],
["Video extras","P wave","Primary (push) seismic wave; faster; passes through solids, liquids and gases. (video)"],
["Video extras","S wave","Secondary (shear) seismic wave; passes only through solids. (video)"],
["Video extras","Shadow zone","An area at the surface where no S (beyond 103°) or no P (103–143°) waves arrive. (video)"]
];
var VCON=[["Endogenous","Exogenous"],["Primordial heat","Radiogenic heat","Accretion","Radioactive decay","K, Th, U"],["Chemical (compositional) layers","Physical (rheological) layers","Rheology / rheological","Mechanical behaviour"],["Moho (Mohorovičić discontinuity)","Gutenberg discontinuity","Discontinuity"],["Crust","Oceanic crust","Continental crust"],["Mantle","Upper mantle","Lower mantle","Lithospheric mantle","Asthenosphere","Mesosphere"],["Core","Outer core","Inner core","Fe-Ni alloy"],["Lithosphere","Tectonic (lithospheric) plates","Lithospheric mantle"],["Rigid","Plastic","Viscous","Liquid"],["Ultramafic","Peridotitic","Peridotite","Dunite"],["Basaltic","Basalt","Gabbro"],["Granitic","Granite"],["Xenolith","Ophiolite","Obduction"],["Meteorite","Asteroid","Chondritic meteorite","Solar nebula"],["Seismology","Seismic wave","Earthquake","Seismic station","Mantle tomography"],["Magnetic field","Magnetic poles","Polar wander","Pole reversal","Geodynamo"],["Hydrosphere","Cryosphere","Permafrost","Groundwater"],["Biosphere","Ecosystem"],["Earth structure","Tectonics","Structural geology","Deformation"],["P wave","S wave","Shadow zone"],["Drilling / borehole","Mining","Sampling","Geological mapping","Outcrop"],["Weathering","Erosion","Transport"],["Mid-ocean ridge","Mantle melting"],["Pillow lava","Sheeted dykes"],["Gravity","Buoyant","Density"]];
var LDR=[["Ni-Fe alloy","Core"],["Peridotite","Mantle"],["Granite","Continental crust"],["Basalt and gabbro","Oceanic crust"],["2900 to 6378 km deep","Core"],["About 30 to 2900 km deep","Mantle"],["About 10 to 13 g/cm³","Core"],["About 3.3 to 5.5 g/cm³","Mantle"],["About 2.7 g/cm³, buoyant","Continental crust"],["About 3 g/cm³, made at mid-ocean ridges","Oceanic crust"],["Average 35 km thick","Continental crust"],["5 to 7 km thick","Oceanic crust"],["Up to ~200 million years old","Oceanic crust"],["Up to billions of years old","Continental crust"],["No samples at all","Core"],["Samples only from its uppermost part","Mantle"],["Ultramafic composition","Mantle"],["All igneous, metamorphic and sedimentary rocks","Continental crust"],["Generates the magnetic field","Core"],["Deep oceanic sediments on top","Oceanic crust"]];
var LOPT=["Continental crust","Oceanic crust","Mantle","Core"];
var SECS=[
   ["Scales and dynamics",["Term","Meaning"],[["Earth structure","Global scale: composition and layering (this lecture)"],["Tectonics","Regional to global: large-scale plate interactions (next lecture)"],["Structural geology","Outcrop to regional: deformation features in rocks (next lecture)"],["Endogenous","Internal processes (driven by internal heat)"],["Exogenous","External processes (driven by solar heat, and gravity)"]]],
   ["Drivers",["Driver","Facts"],[["Heat: solar","External source → exogenous: climate, weather, ocean circulation, winds, weathering, erosion, evaporation, biological activity"],["Heat: primordial","Internal: left over from the formation of the Earth"],["Heat: radiogenic","Internal: decay of radioactive elements, mainly K, Th, U"],["Internal heat controls","Endogenous: movement of material, plate tectonics, magmatism, metamorphism"],["Geothermal gradient","Temperature rises with depth (~25–30 °C/km, lecture 5)"],["Gravity","Layered structure by density (dense sinks, light rises); erosion and transport"],["Rotation","Atmosphere and ocean currents; the outer core"]]],
   ["Chemical layers",["Layer / boundary","Facts"],[["Crust","Uppermost, 5–70 km thick, silicate (basaltic to granitic)"],["Mantle","Middle, silicate, peridotitic (ultramafic)"],["Core","Innermost, Fe-Ni alloy"],["Moho","Mohorovičić discontinuity: crust/mantle, ~5–70 km"],["Gutenberg","Core/mantle boundary, ~2900 km"],["Earth radius","6378 km"]]],
   ["How we know: chemical",["Method","Facts"],[["1. Mapping, sampling, analysing rocks","Outcrops, drilling, mining (deepest borehole ~12 km, never reaches the Moho); xenoliths: peridotite (dunite) in basalt, diamond-bearing eclogite; ophiolites: oceanic crust on land (obduction)"],["2. Meteorites","Chondritic meteorites formed from the same solar nebula material → same composition as Earth"],["3. Lab experiments","Rocks and minerals at high pressure and temperature"],["4. Modelling","Geochemical and geophysical formulas at high P and T"]]],
   ["Physical layers",["Layer","Behaviour"],[["Lithosphere","Rigid; crust + uppermost mantle (the plates)"],["Asthenosphere","Plastic (very viscous liquid); upper mantle; plates slide on it"],["Mesosphere","More rigid than the asthenosphere; lower mantle"],["Outer core","Liquid"],["Inner core","Rigid (because of pressure)"]]],
   ["How we know: physical",["Method","Facts"],[["Seismology","Seismic waves from earthquakes; different in solids vs liquids; speed depends on rigidity and density; mantle tomography maps low/high velocity regions"],["Magnetic field","Compass; magnetic poles roughly align with geographic poles and move (polar wander); liquid Fe-Ni outer core makes electric currents → magnetic field (geodynamo)"]]],
   ["Core and mantle",["Layer","Facts"],[["Core","2900–6378 km; outer + inner; Ni-Fe alloy; ~10–13 g/cm³; generates the magnetic field; no samples (experiments and modelling)"],["Mantle","~30–2900 km; mesosphere, asthenosphere, lithosphere; ultramafic (peridotite); ~3.3–5.5 g/cm³; samples only from the uppermost (lithospheric) part"],["Worksheet","Granite, basalt, peridotite, Ni-Fe alloy, plastic, rigid, liquid, Moho + depth, Gutenberg + depth"]]],
   ["Crust",["Type","Facts"],[["Oceanic","Mid-ocean ridges, mantle melting; basaltic (basalt + gabbro) + deep oceanic sediments; thin 5–7 km (teacher once said 10–11 km); dense ~3 g/cm³; young, up to ~200 million years"],["Continental","Old (up to billions of years); all igneous, metamorphic and sedimentary rocks; thick, average 35 km; buoyant ~2.7 g/cm³"]]],
   ["Earth systems",["Sphere","Meaning"],[["Earth system","Interconnected spheres interacting through flow of matter and energy"],["Geosphere","The solid Earth: rocks, minerals, processes"],["Hydrosphere","All water on, within and above the surface"],["Cryosphere","All frozen water: glaciers, ice caps, ice sheets, permafrost, sea ice"],["Atmosphere","The gaseous envelope"],["Biosphere","All living organisms and their ecosystems"]]],
   ["Video extras (not tested)",["Item","Fact"],[["P waves","Primary, faster; pass through solids, liquids and gases"],["S waves","Secondary, shear; only solids; vanish at the liquid outer core"],["Shadow zones","No S waves beyond 103°; P-wave gap 103°–143°"],["670 km","Discontinuity between upper and lower mantle"]]]
  ];
var STEPS=[
{
"t": "8 min",
"title": "Three scales, one dynamic Earth",
"html": "<p>The lecture starts by separating three fields that sound alike. They differ by <b>scale</b> and <b>focus</b>:</p>\n    <div class=\"tw\"><table><thead><tr><th>Field</th><th>Scale</th><th>Focus</th></tr></thead><tbody>\n      <tr><td><b>Earth structure</b></td><td>Global</td><td>Composition and layering</td></tr>\n      <tr><td><b>Tectonics</b></td><td>Regional to global</td><td>Large-scale plate interactions</td></tr>\n      <tr><td><b>Structural geology</b></td><td>Outcrop to regional</td><td>Deformation features in rocks</td></tr>\n    </tbody></table></div>\n    <p>This lecture is only <b>Earth structure</b>. Structural geology and tectonics are the <b>next</b> lecture.</p>\n    <div class=\"box idea\"><b>The idea</b>Earth is a <b>dynamic, interconnected system</b>. Processes driven from inside the Earth are <b>endogenous</b> (internal). Processes at and above the surface are <b>exogenous</b> (external).</div>\n    <div class=\"box ana\"><b>Analogy</b>A pot of soup on a stove. The burner underneath stirs the soup from inside (endogenous). The air and the cook's spoon work on the surface (exogenous).</div>\n    <div class=\"box trap\"><b>Exam trap</b><b>Endo</b> = inside (think \"<b>en</b>ter\"), <b>exo</b> = outside (think \"<b>ex</b>it\"). Earth structure is global; structural geology is outcrop-scale. Don't let the similar names trick you.</div>\n    <div class=\"chk\" data-q=\"e1\"></div>\n    <div class=\"chk\" data-q=\"e2\"></div>\n    <div class=\"chk\" data-q=\"e4\"></div>"
},
{
"t": "12 min",
"title": "The three drivers: heat, gravity, rotation",
"html": "<h3>1. Heat: three sources</h3>\n    <div class=\"tw\"><table><thead><tr><th>Source</th><th>Inside or outside?</th><th>What it is</th></tr></thead><tbody>\n      <tr><td><b>Solar energy</b></td><td>External</td><td>Heat from the Sun</td></tr>\n      <tr><td><b>Primordial heat</b></td><td>Internal</td><td>Heat left over from the formation of the Earth (from accretion, still stored inside) <span class=\"chip\">recording</span></td></tr>\n      <tr><td><b>Radiogenic heat</b></td><td>Internal</td><td>Heat from the decay of radioactive elements, mainly <b>K, Th, U</b></td></tr>\n    </tbody></table></div>\n    <div class=\"row\" style=\"gap:14px;align-items:flex-start\">\n      <div style=\"flex:1 1 260px\"><p class=\"big\">Internal heat controls</p><ul><li><b>Endogenous</b> processes</li><li>Movement of material in the Earth</li><li>Plate tectonics</li><li>Magmatism</li><li>Metamorphism</li></ul></div>\n      <div style=\"flex:1 1 260px\"><p class=\"big\">Solar heat controls</p><ul><li><b>Exogenous</b> processes</li><li>Climate and weather systems</li><li>Ocean circulation and winds</li><li>Weathering, erosion, evaporation</li><li>Biological activity</li></ul></div>\n    </div>\n    <div class=\"box teach\"><b>Remember</b>The lecture says \"Remember? Geothermal gradient!\" Temperature rises with depth, roughly <b>25 to 30 °C per km</b> (that number is from lecture 5). The teacher said it keeps rising through the lithosphere, asthenosphere and mesosphere. <span class=\"chip\">recording</span></div>\n    <h3>2. Gravity</h3>\n    <ul>\n      <li>Makes the <b>layered structure</b> of the planet by <b>density</b>: dense materials sink, light (buoyant) materials rise.</li>\n      <li>Drives exogenous processes like <b>erosion and transport</b>, for example rockfalls and landslides <span class=\"chip\">recording</span>.</li>\n    </ul>\n    <h3>3. Rotation</h3>\n    <ul><li>Affects the <b>atmosphere and ocean currents</b> (wind and ocean currents).</li><li>Affects the <b>outer core</b>.</li></ul>\n    <div class=\"box ana\"><b>Memory trick</b>The two internal heat sources are the Earth's \"<b>P</b>ension and <b>R</b>ent\": <b>P</b>rimordial = old savings from birth, <b>R</b>adiogenic = income that keeps coming from K, Th, U. The Sun is the only outside source.</div>\n    <h3>Sort them: endogenous or exogenous?</h3>\n    <div id=\"sortEndo\"></div>\n    <div class=\"chk\" data-q=\"e8\"></div>\n    <div class=\"chk\" data-q=\"e10\"></div>\n    <div class=\"chk\" data-q=\"e13\"></div>"
},
{
"t": "15 min",
"title": "The three chemical layers",
"html": "<div class=\"box idea\"><b>The idea</b>Chemical layers <b>reflect the chemical composition</b>: what each layer is <b>made of</b>.</div>\n    <div class=\"tw\"><table><thead><tr><th>Layer</th><th>Where</th><th>Made of</th></tr></thead><tbody>\n      <tr><td><b>1. Crust</b></td><td>Uppermost layer, <b>5 to 70 km</b> thick</td><td><b>Silicate</b>, basaltic to granitic</td></tr>\n      <tr><td><b>2. Mantle</b></td><td>Middle layer</td><td><b>Silicate</b>, peridotitic (ultramafic)</td></tr>\n      <tr><td><b>3. Core</b></td><td>Innermost layer</td><td><b>Fe-Ni alloy</b> (minor S, O, Si <span class=\"chip\">recording</span>)</td></tr>\n    </tbody></table></div>\n    <h3>The boundaries</h3>\n    <ul>\n      <li><b>Mohorovičić discontinuity (Moho)</b> = <b>crust/mantle</b> boundary, about <b>5 to 70 km</b> deep.</li>\n      <li><b>Gutenberg discontinuity</b> = <b>core/mantle</b> boundary, about <b>2900 km</b> deep.</li>\n      <li>Total Earth depth = radius of the Earth: <b>6378 km</b>.</li>\n    </ul>\n    <div class=\"box ana\"><b>Analogy</b>A peach: a thin skin (crust), thick juicy flesh (mantle) and a hard stone in the middle (core). The skin is really thin compared with the flesh, just like the crust.</div>\n    <div class=\"box trap\"><b>Exam trap</b><b>M</b>oho is the <b>M</b>ini one (shallow, 5 to 70 km). <b>G</b>utenberg is the <b>G</b>iant one (deep, 2900 km). Why does the Moho depth vary so much? Because the crust varies: continental crust is much thicker than oceanic crust.</div>\n    <div class=\"box trap\"><b>Watch out</b>The Earth's radius is <b>6378 km</b>.</div>\n    <h3>Dive in: drag from the surface to the centre</h3>\n    <p style=\"font-size:.92rem;color:var(--mute)\">Left half: chemical layers. Right half: physical layers (step 5). Schematic, not to scale.</p>\n    <div id=\"xsec\"></div>\n    <input type=\"range\" id=\"dsl\" min=\"0\" max=\"6378\" step=\"1\" value=\"0\" aria-label=\"Depth in km\">\n    <div class=\"out\" id=\"dout\"></div>\n    <div class=\"chk\" data-q=\"e17\"></div>\n    <div class=\"chk\" data-q=\"e24\"></div>\n    <div class=\"chk\" data-q=\"e25\"></div>\n    <div class=\"chk\" data-q=\"e27\"></div>"
},
{
"t": "12 min",
"title": "How we know the chemical layers",
"html": "<div class=\"box idea\"><b>The problem</b>We can only see the surface. Mines reach a few km. The <b>deepest borehole is about 12 km</b>, and no borehole has ever reached the <b>Moho</b>. So geologists collect clues in <b>four</b> ways.</div>\n    <h3>1. Geological mapping, sampling and analysing rocks</h3>\n    <ul>\n      <li><b>Outcrops</b> (sampling an outcrop), <b>drilling</b> and <b>mining</b>, then lab analysis and geological maps.</li>\n      <li><b>Xenoliths</b>: pieces of deeper rock carried up to the surface <b>inside magma</b>. Classic examples: <b>peridotite (dunite) in basalt</b>, and <b>diamond-bearing eclogite</b>.</li>\n      <li><b>Ophiolites</b>: <b>pieces of oceanic crust exposed on land</b>. Tectonic forces push slices of oceanic crust (even mantle) up onto the continent. This is called <b>obduction</b> <span class=\"chip\">recording</span>.</li>\n    </ul>\n    <h3>2. Meteorite composition</h3>\n    <p>The Earth and <b>chondritic meteorites</b> formed from the <b>same material (the solar nebula)</b>, so they have the <b>same chemical composition</b>. Meteorites are pieces of asteroids. The Earth is layered, but asteroids are not, so a meteorite shows the Earth's <b>average</b> composition <span class=\"chip\">recording</span>.</p>\n    <h3>3. Laboratory experiments</h3>\n    <p>Machines recreate the <b>high pressures and temperatures</b> of the interior, so we see how rocks and minerals behave there.</p>\n    <h3>4. Geochemical and geophysical modelling</h3>\n    <p><b>Mathematical formulas</b> calculate chemical and physical properties under high pressure and temperature.</p>\n    <div class=\"box ana\"><b>Analogy</b>Meteorites are leftover cake batter. The Earth is the baked, layered cake. You can't cut the cake open, but tasting the leftover batter tells you what went in.</div>\n    <div class=\"box trap\"><b>Exam trap</b><b>Xenolith</b> = brought up by <b>magma</b> (volcanic). <b>Ophiolite</b> = brought up by <b>tectonics</b> (obduction). Both give deep rocks at the surface, by different routes.</div>\n    <div class=\"chk\" data-q=\"e29\"></div>\n    <div class=\"chk\" data-q=\"e31\"></div>\n    <div class=\"chk\" data-q=\"e33\"></div>\n    <div class=\"chk\" data-q=\"e36\"></div>"
},
{
"t": "12 min",
"title": "The five physical layers",
"html": "<div class=\"box idea\"><b>The idea</b>Physical layers <b>reflect mechanical (rheological) behaviour</b>: is the layer <b>rigid</b>, <b>plastic</b> or <b>liquid</b>? They sometimes match the chemical layers, but not always.</div>\n    <div class=\"tw\"><table><thead><tr><th>#</th><th>Layer</th><th>Behaviour</th><th>Where</th></tr></thead><tbody>\n      <tr><td>1</td><td><b>Lithosphere</b></td><td><b>Rigid</b></td><td>Crust + <b>uppermost mantle</b>. These are the tectonic (lithospheric) plates <span class=\"chip\">recording</span></td></tr>\n      <tr><td>2</td><td><b>Asthenosphere</b></td><td><b>Plastic</b> (very viscous liquid)</td><td>Upper mantle. Moves very slowly over millions of years; the plates slide on it <span class=\"chip\">recording</span></td></tr>\n      <tr><td>3</td><td><b>Mesosphere</b></td><td><b>More rigid</b> than the asthenosphere</td><td>Lower mantle. Poorly known, inferred mainly from seismology and modelling <span class=\"chip\">recording</span></td></tr>\n      <tr><td>4</td><td><b>Outer core</b></td><td><b>Liquid</b></td><td>Liquid Fe-Ni alloy</td></tr>\n      <tr><td>5</td><td><b>Inner core</b></td><td><b>Rigid</b></td><td>Same Fe-Ni composition as the outer core, but rigid <b>because of the higher pressure</b> <span class=\"chip\">recording</span></td></tr>\n    </tbody></table></div>\n    <div class=\"box ana\"><b>Memory trick</b>Top to bottom: \"<b>L</b>azy <b>A</b>nts <b>M</b>arch <b>O</b>ver <b>I</b>ce\" = <b>L</b>ithosphere, <b>A</b>sthenosphere, <b>M</b>esosphere, <b>O</b>uter core, <b>I</b>nner core. Behaviour pattern: <b>rigid, plastic, rigid, liquid, rigid</b>.</div>\n    <div class=\"box ana\"><b>Analogy</b>A chocolate bar from the fridge: hard chocolate shell (lithosphere) resting on soft caramel that slowly flows (asthenosphere), above firmer nougat (mesosphere).</div>\n    <div class=\"box trap\"><b>Exam trap</b>The <b>lithosphere is not the crust</b>. It is the crust <b>plus</b> the uppermost mantle, so the base of the lithosphere is already peridotite. And the lithosphere, asthenosphere and mesosphere are <b>physical</b> layers, not chemical ones.</div>\n    <div class=\"box teach\"><b>Teacher said</b>When handing out the worksheet: \"I also want you to <b>understand the composition and the mechanical behaviour</b> of these layers.\" That is steps 3 and 5. Expect questions on both.</div>\n    <h3>Sort them: chemical or physical?</h3>\n    <p>There are <b>two ways to split the Earth into layers</b>:</p>\n    <ul><li><b>Chemical</b> = by <b>what it is made of</b>: crust, mantle, core.</li><li><b>Physical</b> = by <b>how it behaves</b> (rigid, plastic or liquid): lithosphere, asthenosphere, mesosphere, outer core, inner core.</li></ul>\n    <p>Sort each layer name into the way of splitting it belongs to. The last two cards are <b>descriptions</b>: does each one describe what something is made of (chemical) or how it behaves (physical)?</p>\n    <div id=\"sortCP\"></div>\n    <div class=\"chk\" data-q=\"e37\"></div>\n    <div class=\"chk\" data-q=\"e40\"></div>\n    <div class=\"chk\" data-q=\"e43\"></div>\n    <div class=\"chk\" data-q=\"e44\"></div>"
},
{
"t": "12 min",
"title": "How we know the physical layers",
"html": "<h3>1. Seismology</h3>\n    <ul>\n      <li>The study of <b>seismic waves</b>.</li>\n      <li>Seismic waves develop because of <b>earthquakes</b>. They pass through the crust, the mantle and even the core, and are recorded by seismic stations around the world <span class=\"chip\">recording</span>.</li>\n      <li>Different waves travel through different materials (<b>solid vs liquid</b>).</li>\n      <li>Their <b>speed depends on rigidity and density</b>.</li>\n      <li><b>Mantle tomography</b>: mapping the mantle through regions of <b>lower and higher seismic wave velocity</b>.</li>\n    </ul>\n    <h3>2. Magnetic field</h3>\n    <ul>\n      <li>We observe the magnetic field at the surface (a <b>compass</b>).</li>\n      <li>The magnetic poles <b>roughly align</b> with the geographic poles, but not exactly.</li>\n      <li>The magnetic poles <b>move</b> (polar wander) and can even <b>reverse</b> <span class=\"chip\">recording</span>.</li>\n      <li>The <b>liquid outer core</b> of iron and nickel moves (helped by Earth's rotation) and creates <b>electrical currents</b>, which generate the magnetic field. This is the <b>geodynamo</b>.</li>\n    </ul>\n    <div class=\"box idea\"><b>Why the magnetic field is a clue</b>A field this big has to be generated somewhere. A dynamo needs <b>moving, electrically conducting liquid</b>, so the field tells us the outer core is <b>liquid metal</b>.</div>\n    <div class=\"box ana\"><b>Analogy</b>Seismology is an ultrasound scan of the Earth. Waves go in, and how they speed up, slow down or vanish shows what is inside, without cutting it open.</div>\n    <div class=\"box teach\"><b>Teacher said</b>After the video: \"I don't need you to remember the details from the video, but I want you to <b>remember what is in the presentation</b>.\" So the points above are the test material. The video extras below are only for understanding.</div>\n    <div class=\"box skip\"><b>Extra (video, not tested, don't memorise)</b>Two body waves: <b>P waves</b> (primary, faster, push waves) pass through solids, liquids and gases. <b>S waves</b> (secondary, shear waves) pass <b>only through solids</b>. At the core/mantle boundary S waves disappear, which shows the <b>outer core is liquid</b>. This leaves \"shadow zones\": no S waves beyond 103°, and a P-wave gap between 103° and 143°. The video also named a mantle discontinuity at 670 km.</div>\n    <h3>Extra: see the shadow zones</h3>\n    <div class=\"seg\" id=\"waveseg\" role=\"group\" aria-label=\"Wave type\"><button data-w=\"S\" aria-pressed=\"true\">S waves</button><button data-w=\"P\" aria-pressed=\"false\">P waves</button></div>\n    <div id=\"shadow\" style=\"margin-top:8px\"></div>\n    <div class=\"out\" id=\"shadowout\"></div>\n    <div class=\"chk\" data-q=\"e49\"></div>\n    <div class=\"chk\" data-q=\"e50\"></div>\n    <div class=\"chk\" data-q=\"e53\"></div>"
},
{
"t": "12 min",
"title": "Core, mantle and the worksheet",
"html": "<div class=\"row\" style=\"gap:14px;align-items:flex-start\">\n      <div class=\"card\" style=\"flex:1 1 300px;margin:6px 0\">\n        <h3 style=\"margin-top:0\">Earth's core</h3>\n        <ul>\n          <li><b>2900 to 6378 km</b> deep</li>\n          <li><b>Outer and inner core</b></li>\n          <li><b>Ni-Fe alloy</b></li>\n          <li><b>Dense</b>, about <b>10 to 13 g/cm³</b> (the teacher said about 10 times water) <span class=\"chip\">recording</span></li>\n          <li><b>Generates Earth's magnetic field</b></li>\n          <li><b>No samples</b>, so it is studied through experiments and modelling (and meteorites)</li>\n        </ul>\n      </div>\n      <div class=\"card\" style=\"flex:1 1 300px;margin:6px 0\">\n        <h3 style=\"margin-top:0\">Earth's mantle</h3>\n        <ul>\n          <li>About <b>30 to 2900 km</b> deep</li>\n          <li>Contains the <b>mesosphere, asthenosphere</b> and the lower part of the <b>lithosphere</b></li>\n          <li><b>Ultramafic</b> composition (<b>peridotite</b>)</li>\n          <li><b>Dense</b>, about <b>3.3 to 5.5 g/cm³</b></li>\n          <li><b>Samples only from the uppermost (lithospheric) part</b></li>\n        </ul>\n      </div>\n    </div>\n    <div class=\"box trap\"><b>Exam trap</b>The <b>mantle is rock</b> (silicate, peridotite), not metal, and it is mostly solid even though the asthenosphere slowly flows. The <b>core is metal</b> (Fe-Ni). Also: we have <b>some</b> mantle samples (top part only), but <b>no</b> core samples at all.</div>\n    <div class=\"box teach\"><b>The worksheet (high chance of being tested)</b>In class you filled in a sheet with the layers, using: <b>granite, basalt, peridotite, Ni-Fe alloy, plastic, rigid, liquid</b>, plus the <b>Moho with its depth</b> and the <b>Gutenberg discontinuity with its depth</b>. The teacher also asked you to write about seismic waves on it.</div>\n    <h3>Redo the worksheet</h3>\n    <p>Pick where each word belongs.</p>\n    <div id=\"worksheet\"></div><div id=\"ws2\"></div><div id=\"ws3\"></div>\n    <div class=\"chk\" data-q=\"e58\"></div>\n    <div class=\"chk\" data-q=\"e60\"></div>\n    <div class=\"chk\" data-q=\"e63\"></div>"
},
{
"t": "15 min",
"title": "Oceanic vs continental crust",
"html": "<div class=\"tw\"><table><thead><tr><th></th><th>Oceanic crust</th><th>Continental crust</th></tr></thead><tbody>\n      <tr><td><b>Formed</b></td><td>At <b>mid-ocean ridges</b>, by <b>mantle melting</b></td><td>Over a long history; various ages</td></tr>\n      <tr><td><b>Made of</b></td><td><b>Basaltic</b>: basalt and gabbro, plus deep oceanic sediments</td><td><b>All types</b> of igneous, metamorphic and sedimentary rocks</td></tr>\n      <tr><td><b>Thickness</b></td><td><b>Thin</b>, 5 to 7 km</td><td><b>Thick</b>, average 35 km</td></tr>\n      <tr><td><b>Density</b></td><td><b>Dense</b>, about 3 g/cm³</td><td><b>Buoyant</b> (low density), about 2.7 g/cm³</td></tr>\n      <tr><td><b>Age</b></td><td><b>Young</b>, up to about 200 million years</td><td><b>Old</b>, various ages up to billions of years</td></tr>\n    </tbody></table></div>\n    <div class=\"box trap\"><b>Watch out</b>The official value for oceanic crust is <b>5 to 7 km</b>. In class the teacher once said \"on average 10 to 11 km\", but <b>5 to 7 km is the safer answer</b>.</div>\n    <h3>Compare them yourself</h3>\n    <div class=\"seg\" id=\"crustseg\" role=\"group\" aria-label=\"Crust type\"><button data-c=\"o\" aria-pressed=\"true\">Oceanic</button><button data-c=\"c\" aria-pressed=\"false\">Continental</button></div>\n    <div class=\"out\" id=\"crustout\"></div>\n    <h3>More from the lecture <span class=\"chip\">recording</span></h3>\n    <ul>\n      <li>The <b>youngest</b> oceanic crust is at the mid-ocean ridges (only thousands of years old). It gets older towards the continents, because new crust keeps forming at the ridge and spreading apart (e.g. the Mid-Atlantic Ridge).</li>\n      <li>Oceanic crust is denser than continental crust, but less dense than the mantle.</li>\n      <li>Continental crust is buoyant, so it \"floats\" on the mantle and is rarely dragged down into it. That is why <b>land sits on continental crust</b>, while the denser oceanic crust lies deeper, under the oceans.</li>\n      <li>The <b>oldest continental regions</b> are about <b>3.5 billion years</b> old, in <b>Canada</b>. The Bohemian Massif crust is mostly <b>300 to 600 million years</b> old (the recording just says \"300 to 600\").</li>\n      <li>Young continental crust (0 to 250 million years): Andes, North American Cordilleras, Himalaya and Alps. Very old regions: Africa, Canada, Greenland.</li>\n    </ul>\n    <h3>Build the oceanic crust, top to bottom <span class=\"chip\">recording</span></h3>\n    <p style=\"font-size:.95rem\">The teacher showed a cross-section of oceanic crust and the mantle below it. Tap the layers in order, <b>from the sea floor down</b>.</p>\n    <div id=\"ostackW\"></div>\n    <div class=\"chk\" data-q=\"e65\"></div>\n    <div class=\"chk\" data-q=\"e67\"></div>\n    <div class=\"chk\" data-q=\"e74\"></div>"
},
{
"t": "8 min",
"title": "Earth systems: the five spheres",
"html": "<div class=\"box idea\"><b>The idea</b>An <b>Earth system</b> = <b>interconnected spheres</b>: physical, chemical and biological subsystems that <b>constantly interact through the flow of matter and energy</b>.</div>\n    <div class=\"tw\"><table><thead><tr><th>Sphere</th><th>What it is</th><th>Examples</th></tr></thead><tbody>\n      <tr><td><b>Geosphere</b></td><td>The solid Earth: rocks, minerals and the processes that shape them</td><td>Rocks, minerals</td></tr>\n      <tr><td><b>Hydrosphere</b></td><td>All water on, within and above the Earth's surface</td><td>Oceans, seas, rivers, lakes, glaciers, groundwater, atmospheric water vapour</td></tr>\n      <tr><td><b>Cryosphere</b></td><td>All frozen water (ice and snow)</td><td>Glaciers, ice caps, ice sheets, permafrost, sea ice</td></tr>\n      <tr><td><b>Atmosphere</b></td><td>The gaseous envelope surrounding the Earth</td><td>(the air around us)</td></tr>\n      <tr><td><b>Biosphere</b></td><td>All living organisms and the ecosystems they form</td><td>Plants, animals, fungi, protists, bacteria, archaea</td></tr>\n    </tbody></table></div>\n    <div class=\"box ana\"><b>Memory trick</b>\"<b>G</b>reat <b>H</b>ippos <b>C</b>an't <b>A</b>lways <b>B</b>athe\" = <b>G</b>eosphere, <b>H</b>ydrosphere, <b>C</b>ryosphere, <b>A</b>tmosphere, <b>B</b>iosphere.</div>\n    <div class=\"box trap\"><b>Exam trap</b>The <b>lithosphere, asthenosphere and mesosphere are layers</b>, not Earth-system spheres. Water vapour in the air counts as <b>hydrosphere</b> . Glaciers appear under both hydrosphere and cryosphere: if the question says \"all frozen water\", the answer is the <b>cryosphere</b>.</div>\n    <div class=\"box teach\"><b>Teacher said</b>This part was \"rather just a recap of the basics\" from high school. He went through it quickly, so expect at most one easy question. <span class=\"chip\">recording</span></div>\n    <h3>Which sphere?</h3>\n    <div id=\"sortSph\"></div>\n    <div class=\"chk\" data-q=\"e79\"></div>\n    <div class=\"chk\" data-q=\"e85\"></div>\n    "
}
];
function initAll(){
sorter($("#sortEndo"),[
 ["Plate tectonics","n","Driven by internal heat."],["Weathering","x","Driven by solar heat at the surface."],["Magmatism","n","Driven by internal heat."],["Climate and weather","x","Driven by solar heat."],["Metamorphism","n","Driven by internal heat."],["Erosion","x","Solar heat (and gravity) at the surface."],["Movement of material inside the Earth","n","Driven by internal heat."],["Ocean circulation and winds","x","Driven by solar heat."],["Evaporation","x","Driven by solar heat."],["Biological activity","x","Controlled by solar heat."]
],[["n","Endogenous"],["x","Exogenous"]]);
sorter($("#sortCP"),[
 ["Crust","c","Defined by composition (silicate, basaltic to granitic)."],["Mantle","c","Defined by composition (peridotite)."],["Core","c","Defined by composition (Fe-Ni)."],["Lithosphere","p","Defined by behaviour: rigid."],["Asthenosphere","p","Defined by behaviour: plastic."],["Mesosphere","p","Defined by behaviour: more rigid."],["Outer core","p","Defined by behaviour: liquid."],["Inner core","p","Defined by behaviour: rigid."],["Description: \u201cmade of Fe-Ni alloy\u201d","c","This says what the core is MADE OF, so it is a chemical (composition) description."],["Description: \u201cbehaves plastically, flows slowly\u201d","p","This says how a layer BEHAVES (the asthenosphere), so it is a physical description."]
],[["c","Chemical (made of)","layers defined by what they are MADE OF (their composition): crust, mantle, core."],["p","Physical (behaves)","layers defined by how they BEHAVE (rigid, plastic or liquid): lithosphere, asthenosphere, mesosphere, outer core, inner core."]]);
sorter($("#worksheet"),[
 ["Granite","cc","Granite is typical of the continental crust."],["Basalt","oc","Basalt (with gabbro) makes the oceanic crust."],["Peridotite","m","Peridotite is the rock of the mantle."],["Ni-Fe alloy","core","The core is Ni-Fe alloy."]
],[["cc","Continental crust"],["oc","Oceanic crust"],["m","Mantle"],["core","Core"]]);
sorter($("#ws2"),[
 ["Rigid","l","The lithosphere is rigid (so are the mesosphere, more or less, and the inner core)."],["Plastic","a","The asthenosphere is plastic."],["Liquid","o","The outer core is liquid."]
],[["l","Lithosphere"],["a","Asthenosphere"],["o","Outer core"]]);
sorter($("#ws3"),[
 ["Moho","cm","Crust/mantle boundary, about 5 to 70 km."],["Gutenberg discontinuity","mc","Mantle/core boundary, about 2900 km."]
],[["cm","Crust/mantle, ~5–70 km"],["mc","Mantle/core, ~2900 km"]]);
sorter($("#sortSph"),[
 ["Permafrost","c","All frozen water: cryosphere."],["Groundwater","h","Water within the Earth: hydrosphere."],["Water vapour in the air","h","Water above the surface counts as hydrosphere."],["Fungi","b","Living organisms: biosphere."],["A granite outcrop","g","Rocks: geosphere."],["Sea ice","c","Frozen water: cryosphere."],["The gas envelope around Earth","a","Atmosphere."],["Bacteria and archaea","b","Living organisms: biosphere."],["A river","h","Liquid water: hydrosphere."],["Minerals and rock-forming processes","g","The solid Earth: geosphere."]
],[["g","Geo"],["h","Hydro"],["c","Cryo"],["a","Atmo"],["b","Bio"]]);

var CX=200,CY=170,RR=150;
var BRK=[[0,150],[40,142],[100,134],[670,116],[2900,74],[5150,36],[6378,0]];
function rad(d){for(var i=1;i<BRK.length;i++){if(d<=BRK[i][0]){var a=BRK[i-1],b=BRK[i];return a[1]+(b[1]-a[1])*(d-a[0])/(b[0]-a[0])}}return 0}
var COL={crust:"#CDB08A",mantle:"#D88A4E",core:"#F2C14E",lith:"#BFA27C",asth:"#E8A86A",meso:"#C46A3A",oc:"#F2C14E",ic:"#F7E3A1"};
(function(){
  var s='<svg class="xsec" viewBox="0 0 400 352" role="img" aria-label="Schematic cross-section of the Earth: chemical layers on the left half, physical layers on the right half"><defs><clipPath id="cl"><rect x="0" y="0" width="'+CX+'" height="340"/></clipPath><clipPath id="cr"><rect x="'+CX+'" y="0" width="'+(400-CX)+'" height="340"/></clipPath></defs>';
  s+='<g clip-path="url(#cl)"><circle id="c-crust" cx="'+CX+'" cy="'+CY+'" r="150" fill="'+COL.crust+'"/><circle id="c-mantle" cx="'+CX+'" cy="'+CY+'" r="'+rad(40)+'" fill="'+COL.mantle+'"/><circle id="c-core" cx="'+CX+'" cy="'+CY+'" r="'+rad(2900)+'" fill="'+COL.core+'"/></g>';
  s+='<g clip-path="url(#cr)"><circle id="p-lith" cx="'+CX+'" cy="'+CY+'" r="150" fill="'+COL.lith+'"/><circle id="p-asth" cx="'+CX+'" cy="'+CY+'" r="'+rad(100)+'" fill="'+COL.asth+'"/><circle id="p-meso" cx="'+CX+'" cy="'+CY+'" r="'+rad(670)+'" fill="'+COL.meso+'"/><circle id="p-oc" cx="'+CX+'" cy="'+CY+'" r="'+rad(2900)+'" fill="'+COL.oc+'"/><circle id="p-ic" cx="'+CX+'" cy="'+CY+'" r="'+rad(5150)+'" fill="'+COL.ic+'"/></g>';
  s+='<line x1="'+CX+'" y1="18" x2="'+CX+'" y2="322" stroke="#1b1b1b" stroke-width="1.2"/>';
  function P(a,r){var t=a*Math.PI/180;return [(CX+r*Math.sin(t)).toFixed(1),(CY-r*Math.cos(t)).toFixed(1)]}
  var pc=P(-30,146),pl=P(22,142),pa=P(40,125);
  s+='<line class="lead" x1="44" y1="27" x2="'+pc[0]+'" y2="'+pc[1]+'"/><text class="side" x="6" y="31">Crust</text>';
  s+='<line class="lead" x1="318" y1="22" x2="'+pl[0]+'" y2="'+pl[1]+'"/><text class="side" x="396" y="26" text-anchor="end">Lithosphere</text>';
  s+='<line class="lead" x1="303" y1="57" x2="'+pa[0]+'" y2="'+pa[1]+'"/><text class="side" x="396" y="61" text-anchor="end">Asthenosphere</text>';
  s+='<text class="lab" x="'+(CX-62)+'" y="'+(CY-92)+'" text-anchor="middle">Mantle</text><text class="lab" x="'+(CX-36)+'" y="'+(CY+4)+'" text-anchor="middle">Core</text>';
  s+='<text class="lab" x="'+(CX+60)+'" y="'+(CY-80)+'" text-anchor="middle">Mesosphere</text><text class="lab" x="'+(CX+55)+'" y="'+(CY-12)+'" text-anchor="middle">Outer core</text><text class="lab" x="'+(CX+18)+'" y="'+(CY+6)+'" text-anchor="middle">Inner</text>';
  s+='<circle id="dring" class="depthring" cx="'+CX+'" cy="'+CY+'" r="150"/><circle id="ddot" cx="'+CX+'" cy="'+(CY-150)+'" r="5" fill="#111" stroke="#fff" stroke-width="1.5"/>';
  s+='<text class="side" x="'+(CX-150)+'" y="342">← Chemical</text><text class="side" x="'+(CX+150)+'" y="342" text-anchor="end">Physical →</text></svg>';
  $("#xsec").innerHTML=s;
})();
function layerAt(d){
  var chem=d<=40?"crust":(d<2900?"mantle":"core");
  var phys=d<=100?"lith":(d<=670?"asth":(d<2900?"meso":(d<5150?"oc":"ic")));
  return {chem:chem,phys:phys};
}
var CHEMTXT={crust:["Crust","Silicate, basaltic to granitic","Oceanic about 3 g/cm³, continental about 2.7 g/cm³"],mantle:["Mantle","Silicate, peridotite (ultramafic)","About 3.3 to 5.5 g/cm³"],core:["Core","Fe-Ni alloy","About 10 to 13 g/cm³"]};
var PHYSTXT={lith:["Lithosphere","Rigid (crust + uppermost mantle)"],asth:["Asthenosphere","Plastic, very viscous; the plates slide on it"],meso:["Mesosphere","More rigid than the asthenosphere (lower mantle)"],oc:["Outer core","Liquid; generates the magnetic field"],ic:["Inner core","Rigid, because of the pressure"]};
function upDepth(){
  var d=+$("#dsl").value,L=layerAt(d),r=rad(d);
  $("#dring").setAttribute("r",Math.max(r,0.01));$("#ddot").setAttribute("cy",CY-r);
  ["crust","mantle","core"].forEach(function(k){$("#c-"+k).classList.toggle("on",k===L.chem)});
  ["lith","asth","meso","oc","ic"].forEach(function(k){$("#p-"+k).classList.toggle("on",k===L.phys)});
  var note="";
  if(d===0)note="You are at the surface.";
  else if(d>=5&&d<=70)note="Somewhere in this range is the <b>Moho</b> (crust/mantle boundary, 5 to 70 km). Under oceans it is shallow, under continents deep. The deepest borehole (~12 km) never reached it.";
  else if(d>=2850&&d<=2950)note="You are at the <b>Gutenberg discontinuity</b> (mantle/core, about 2900 km).";
  else if(d>=6370)note="The centre of the Earth: <b>6378 km</b> deep (the radius).";
  var C=CHEMTXT[L.chem],P=PHYSTXT[L.phys];
  $("#dout").innerHTML='<div class="big">'+d+' km deep</div><div class="kv"><span>Chemical layer</span><span><b>'+C[0]+'</b></span><span>Made of</span><span>'+C[1]+'</span><span>Density</span><span>'+C[2]+'</span><span>Physical layer</span><span><b>'+P[0]+'</b></span><span>Behaviour</span><span>'+P[1]+'</span></div>'+(note?'<p style="margin:8px 0 0">'+note+'</p>':'')+'<p style="margin:8px 0 0;font-size:.85rem;color:var(--mute)">Learn these: Moho 5–70 km, Gutenberg ~2900 km, radius 6378 km, mantle ~30–2900 km. The other boundaries in this picture (lithosphere ~100 km, 670 km, inner core ~5150 km) are approximate textbook values, not tested: don\'t memorise them.</p>';
}
$("#dsl").oninput=upDepth;upDepth();
(function(){
  var cx=170,cy=165,R=130,rc=R*3478/6378;
  function pt(a,r){var t=a*Math.PI/180;return [cx+r*Math.sin(t),cy-r*Math.cos(t)]}
  function arc(a1,a2,cls){var p1=pt(a1,R+7),p2=pt(a2,R+7),large=(a2-a1)>180?1:0;return '<path class="zone '+cls+'" d="M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' A'+(R+7)+' '+(R+7)+' 0 '+large+' 1 '+p2[0].toFixed(1)+' '+p2[1].toFixed(1)+'"/>'}
  function tick(a,label){var p=pt(a,R+24);return '<text class="tick" x="'+p[0].toFixed(1)+'" y="'+(p[1]+4).toFixed(1)+'" text-anchor="middle">'+label+'</text>'}
  var base='<circle class="surf" cx="'+cx+'" cy="'+cy+'" r="'+R+'"/><circle class="mant" cx="'+cx+'" cy="'+cy+'" r="'+(R-4)+'"/><circle class="core" cx="'+cx+'" cy="'+cy+'" r="'+rc+'"/><text x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#1b1b1b">liquid outer core</text>';
  var star=pt(0,R);base+='<circle cx="'+star[0]+'" cy="'+star[1]+'" r="7" fill="#B42318" stroke="#fff" stroke-width="2"/><text class="tick" x="'+star[0]+'" y="'+(star[1]-14)+'" text-anchor="middle">earthquake</text>';
  var V={S:base+arc(103,257,"zs")+tick(103,"103°")+tick(257,"103°"),P:base+arc(103,143,"zp")+arc(217,257,"zp")+tick(103,"103°")+tick(143,"143°")+tick(217,"143°")+tick(257,"103°")};
  var T={S:"<b>S waves</b> (shear) only travel through solids. They are stopped by the liquid outer core, so beyond <b>103°</b> from the earthquake no S waves arrive (red). This is how we know the outer core is liquid.",P:"<b>P waves</b> pass through solids, liquids and gases, but they bend (refract) at the core. That leaves a gap between <b>103° and 143°</b> (purple) where no P waves arrive."};
  function draw(w){$("#shadow").innerHTML='<svg class="shadow" viewBox="0 0 340 330" role="img" aria-label="Seismic shadow zone for '+w+' waves">'+V[w]+'</svg>';$("#shadowout").innerHTML=T[w]+' <span class="chip x">video extra</span>'}
  $("#waveseg").onclick=function(e){var b=e.target.closest("button");if(!b)return;$$("#waveseg button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});draw(b.getAttribute("data-w"))};
  draw("S");
})();
var CRUST={o:{n:"Oceanic crust",r:[["Formed","At mid-ocean ridges, by mantle melting"],["Made of","Basalt and gabbro + deep oceanic sediments"],["Thickness","Thin: 5 to 7 km"],["Density","Dense: about 3 g/cm³"],["Age","Young: up to about 200 million years"],["Sits","Lower, under the oceans"]]},c:{n:"Continental crust",r:[["Formed","Over a long history; various ages"],["Made of","All types of igneous, metamorphic and sedimentary rocks"],["Thickness","Thick: average 35 km"],["Density","Buoyant: about 2.7 g/cm³"],["Age","Old: up to billions of years (oldest ~3.5 billion, Canada)"],["Sits","Higher; floats on the mantle and forms the land"]]}};
function drawCrust(k){var c=CRUST[k];$("#crustout").innerHTML='<div class="big">'+c.n+'</div><div class="kv">'+c.r.map(function(x){return '<span>'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'}
$("#crustseg").onclick=function(e){var b=e.target.closest("button");if(!b)return;$$("#crustseg button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});drawCrust(b.getAttribute("data-c"))};
drawCrust("o");
GEO.order($("#ostackW"),["Deep-sea sediments","Pillow lavas (basalt)","Sheeted dykes","Gabbro","Moho","Mantle peridotite"],{done:"Sediments on top, then pillow lavas (basalt that erupted into water), sheeted dykes (the feeder cracks), gabbro, then the Moho and the mantle peridotite. Basalt + gabbro is why oceanic crust is called basaltic.",wrong:"Not next. Think: what is lying on the sea floor, and what is deepest?"});
}
STEPS[0].init=initAll;
GEO.register({
  id:"t6",num:6,title:"Earth structure",short:"Earth structure",sub:"Lecture 6 · test Mon 16 Nov + final exam",
  blurb:"Chemical and physical layers, Moho and Gutenberg, oceanic vs continental crust, the five spheres.",
  h1:"Earth structure, one step at a time",
  start:{lede:"You never need the slides: everything for the test is taught here, step by step. Everything in this lecture can be tested (except boxes marked <i>extra</i>). The test is the 5-minute quiz at the start of Monday's lecture (16 Nov).",status:"Next test: start of the lecture on Monday 16 Nov. It covers this lecture.",plan:"<h3>Tonight, about 2 hours</h3>\n    <ol>\n      <li><b>Learn, step by step</b>: 9 short steps. Do every check question and play with each widget.</li>\n      <li><b>12 layer cards</b>: flip all 12, then play \"Which one am I?\" until you get 8 right in a row.</li>\n      <li>Sleep. Sleep is when it sticks.</li>\n    </ol>\n    <h3>Before the test, 1 to 2 hours</h3>\n    <ol>\n      <li><b>Rocks &amp; numbers</b>: do the \"Which layer?\" drill until you get 10 in a row.</li>\n      <li><b>Vocabulary</b> quiz, then <b>Cheat sheet</b> in test mode: say each blurred answer out loud, then tap to check.</li>\n      <li><b>Mock test</b> (7 questions, 5 minutes) twice, then <b>Review</b> until it is empty.</li>\n    </ol>",six:["<b>Chemical layers (3)</b>, by composition: <b>crust</b> (silicate, basaltic to granitic), <b>mantle</b> (peridotite, ultramafic), <b>core</b> (Fe-Ni alloy).", "<b>Physical layers (5)</b>, by behaviour: <b>lithosphere</b> (rigid) → <b>asthenosphere</b> (plastic) → <b>mesosphere</b> (more rigid) → <b>outer core</b> (liquid) → <b>inner core</b> (rigid).", "<b>Moho</b> = crust/mantle, about <b>5 to 70 km</b>. <b>Gutenberg</b> = mantle/core, about <b>2900 km</b>. Earth's radius <b>6378 km</b>.", "<b>Oceanic crust</b>: mid-ocean ridges, basalt + gabbro, thin (5 to 7 km), dense (~3 g/cm³), young (up to ~200 million years). <b>Continental crust</b>: all rock types, thick (~35 km), buoyant (~2.7 g/cm³), old (up to billions of years).", "<b>Drivers</b>: heat (solar = external; primordial and radiogenic K, Th, U = internal), gravity, rotation. Internal heat → <b>endogenous</b>, solar heat → <b>exogenous</b>.", "<b>How we know</b>: rocks (outcrops, drilling, mining, xenoliths, ophiolites), meteorites, lab experiments, modelling; and for the physical layers <b>seismology</b> and the <b>magnetic field</b> (geodynamo in the liquid outer core)."]},
  must:"layers, boundaries and depths",
  mockNote:"The timed test only uses tested material. \"All questions\" also includes 3 video extras, marked \"video extra\".",
  steps:STEPS,Q:Q,VOC:VOC,VCON:VCON,
  cards:{tab:"12 layer cards",h1:"12 layer cards",who:"Which one am I?",labels:{d:"Depth / size",s:"Behaviour",c:"Made of",k:"Key fact"},keys:["d","s","c","k"],
    items:CARDS.map(function(c){return {n:c.n,grp:c.g,d:c.d,s:c.s,c:c.c,k:c.k,clue:c.w}})},
  sheet:SECS.map(function(s){return s}),
  names:{tab:"Rocks & numbers",h1:"Rocks &amp; numbers: what you need",small:"Drill: which layer?",
    html:'<div class="card"><h2>Short answer</h2><p>This lecture has few new names, but a lot of <b>numbers</b>, and every rock or material belongs to <b>one layer</b>. The worksheet tested exactly that link (granite, basalt, peridotite, Ni-Fe alloy), so learn each name together with its layer.</p><p><span class="need must">Must know</span> core test facts &nbsp; <span class="need nice">Good to know</span> said in class or helps understanding &nbsp; <span class="need skip">Skip</span> video only</p></div><div class="card"><h2>Drill: which layer?</h2><p>One clue, four choices. Streak: <b id="lstreak">0</b> (aim for 10).</p><div id="ldrill"></div></div>',
    tables:[{title:"Numbers",head:["What","Number","Need it?"],rows:[
 ["Crust thickness","5 to 70 km",MUST],["Moho depth","About 5 to 70 km",MUST],["Gutenberg depth","About 2900 km",MUST],["Earth's radius","6378 km",MUST],
 ["Mantle","About 30 to 2900 km deep; 3.3 to 5.5 g/cm³",MUST],["Core","2900 to 6378 km deep; 10 to 13 g/cm³",MUST],
 ["Oceanic crust","5 to 7 km thick; ~3 g/cm³; up to ~200 million years",MUST],["Continental crust","Average 35 km; ~2.7 g/cm³; up to billions of years",MUST],
 ["Deepest borehole","About 12 km (never reached the Moho)",NICE],["Geothermal gradient","About 25 to 30 °C per km (lecture 5)",NICE],
 ["Oceanic crust said aloud","10 to 11 km (use 5 to 7 km in the test)",NICE],["Oldest continental crust","About 3.5 billion years, Canada (recording)",NICE],["Bohemian Massif crust","About 300 to 600 million years (recording)",NICE],
 ["670 km, 103°, 143°","Upper/lower mantle boundary; S and P shadow zones (video)",SKIP]
]},{title:"Rocks and materials",head:["Name","Where / what","Need it?"],rows:[
 ["Granite","Continental crust (felsic, light)",MUST],["Basalt","Oceanic crust (mafic, dark); also the magma carrying peridotite xenoliths",MUST],["Gabbro","Oceanic crust (coarse version of basalt)",MUST],["Peridotite","The mantle (ultramafic)",MUST],["Ni-Fe alloy","The core",MUST],
 ["Deep oceanic sediments","On top of the oceanic crust",MUST],["Xenolith","Rock fragment carried up in magma",MUST],["Ophiolite","Oceanic crust exposed on land (by obduction)",MUST],["Chondritic meteorite","Same composition as Earth (solar nebula)",MUST],["K, Th, U","Radioactive elements giving radiogenic heat",MUST],
 ["Dunite","A peridotite (mostly olivine); classic xenolith in basalt",NICE],["Eclogite","High-pressure rock (garnet + omphacite, lecture 5); classic diamond-bearing xenolith",NICE],["Diamond","Carried up inside eclogite xenoliths",NICE],["Pillow lavas, sheeted dykes","Layers of oceanic crust (recording / cross-section)",NICE],["Olivine, pyroxene","The minerals of peridotite (lecture 2/3)",NICE],["S, O, Si","Minor elements in the core (recording)",NICE]
]}],
    init:function(){var last=-1;GEO.drill($("#ldrill"),"lstreak",function(){var n;do{n=Math.floor(Math.random()*LDR.length)}while(n===last);last=n;var r=LDR[n];return {q:"Which layer: <b>"+esc(r[0])+"</b>?",opts:LOPT.slice(),ans:r[1],fb:esc(r[0])+" → <b>"+r[1]+"</b>."}})}},
  mastery:{facts:[[1, "Structural geology studies deformation in rocks from {outcrop|global|atomic|planetary} to regional scale."], [1, "Tectonics studies plate interactions from {regional to global|outcrop to regional|crystal to outcrop|local to outcrop} scale."], [1, "{Endogenous|Exogenous|Sedimentary|Atmospheric} processes are driven by Earth's internal heat."], [1, "{Exogenous|Endogenous|Magmatic|Tectonic} processes happen at and above the Earth's surface."], [2, "The three drivers of Earth's dynamics are heat, gravity and {rotation|wind|water|magnetism}."], [2, "Radiogenic heat comes from the decay of K, Th and {U|Fe|Ni|Si}."], [2, "{Primordial|Radiogenic|Solar|Geothermal} heat is left over from the formation of the Earth."], [2, "Solar heat mainly controls {exogenous|endogenous|magmatic|metamorphic} processes such as weather, erosion and weathering."], [2, "The {geothermal gradient|Moho|geodynamo|asthenosphere} describes how temperature rises with depth."], [2, "Because of {gravity|rotation|solar heat|wind}, dense materials sink and light (buoyant) materials rise."], [2, "Rotation affects the atmosphere, ocean currents and the {outer core|inner core|crust|mesosphere}."], [3, "The three chemical layers are the crust, the mantle and the {core|lithosphere|asthenosphere|mesosphere}."], [3, "The crust is {5 to 70|500 to 700|1 to 2|100 to 200} km thick."], [3, "The mantle is made of {peridotitic|granitic|basaltic|limestone} (ultramafic) silicate rock."], [3, "The core is made of an {Fe-Ni|Si-O|K-Th|Ca-Mg} alloy."], [3, "The boundary between the crust and the mantle is the {Moho|Gutenberg discontinuity|geodynamo|asthenosphere}."], [3, "The boundary between the mantle and the core is the {Gutenberg|Mohorovičić|Conrad|Wegener} discontinuity."], [3, "The Gutenberg discontinuity lies at about {2900|35|70|6378} km depth."], [3, "The Earth's radius is {6378|637|2900|12756} km."], [3, "The deepest borehole is about {12|70|2|120} km deep and never reached the Moho."], [4, "{Xenoliths|Ophiolites|Meteorites|Geodes} are fragments of deeper rock carried up inside magma."], [4, "{Ophiolites|Xenoliths|Chondrites|Batholiths} are pieces of oceanic crust exposed on land."], [4, "Ophiolites are pushed up onto continental crust by {obduction|subduction|erosion|weathering}."], [4, "{Chondritic|Iron|Martian|Lunar} meteorites formed from the same solar nebula as the Earth, so they have the same composition."], [4, "A classic xenolith is peridotite (dunite) carried up in {basalt|granite|sandstone|limestone}."], [4, "Diamond-bearing {eclogite|granite|sandstone|limestone} is a classic xenolith."], [4, "Laboratory experiments show how rocks behave at high {pressure and temperature|speed and light|humidity and wind|salt and acidity}."], [5, "From the surface down: lithosphere, asthenosphere, {mesosphere|crust|mantle|geosphere}, outer core, inner core."], [5, "The lithosphere is the crust plus the {uppermost mantle|outer core|lower mantle|inner core}."], [5, "The asthenosphere is {plastic|rigid|liquid|gaseous}: a very viscous liquid."], [5, "The {outer core|inner core|mesosphere|asthenosphere} is the only liquid layer."], [5, "The inner core is rigid because of the higher {pressure|temperature|water content|rotation}."], [5, "Tectonic plates move on the {asthenosphere|mesosphere|inner core|outer core}."], [5, "The physical layers reflect {mechanical behaviour|chemical composition|age|colour}: rigid, plastic or liquid."], [5, "The mesosphere is the {lower|upper|whole|uppermost} mantle and is more rigid than the asthenosphere."], [6, "Seismic waves are caused by {earthquakes|tides|winds|the magnetic field}."], [6, "Seismic wave speed depends on the rigidity and {density|colour|age|magnetism} of the material."], [6, "Mapping slow and fast seismic regions in the mantle is called mantle {tomography|topography|stratigraphy|petrology}."], [6, "Electric currents in the moving liquid outer core create the magnetic field: the {geodynamo|geothermal gradient|Moho|asthenosphere}."], [6, "Magnetic poles move ({polar wander|continental drift|subduction|obduction}) and can reverse."], [7, "The core lies between 2900 and {6378|637|1200|12756} km depth."], [7, "The core has a density of about {10 to 13|2.7|3.3 to 5.5|1} g/cm³."], [7, "The mantle has a density of about {3.3 to 5.5|10 to 13|2.7|1} g/cm³."], [7, "The mantle lies between about 30 and {2900|6378|670|35} km depth."], [7, "We only have samples from the {uppermost|lowest|whole|deepest} part of the mantle."], [7, "There are no samples of the core, so it is studied with experiments and {modelling|boreholes|xenoliths|ophiolites}."], [8, "Oceanic crust forms at {mid-ocean ridges|mountain belts|deep trenches|continental rifts} by mantle melting."], [8, "Oceanic crust is {5 to 7|35|70|10 to 13} km thick."], [8, "Oceanic crust has a density of about {3|2.7|5.5|13} g/cm³."], [8, "Oceanic crust is at most about {200|2000|20|4000} million years old."], [8, "Oceanic crust is made of basalt and {gabbro|granite|gneiss|limestone}, plus deep-sea sediments."], [8, "From the sea floor down: sediments, {pillow lavas|gabbro|peridotite|granite}, sheeted dykes, gabbro."], [8, "Continental crust is on average about {35|7|70|200} km thick."], [8, "Continental crust has a density of about {2.7|3|5.5|10} g/cm³, so it is buoyant."], [8, "Continental crust can be up to {billions of|200 million|2000|20 million} years old."], [9, "The five spheres are geosphere, hydrosphere, {cryosphere|lithosphere|asthenosphere|mesosphere}, atmosphere and biosphere."], [9, "Permafrost belongs to the {cryosphere|hydrosphere|atmosphere|geosphere}."], [9, "The {biosphere|geosphere|hydrosphere|atmosphere} is all living organisms and their ecosystems."], [9, "The {hydrosphere|cryosphere|biosphere|geosphere} is all water on, within and above the Earth's surface."]]},
  foot:"Sources: lecture 6 slides \"Earth structure\" (Mgr. Václav Santolík, PhD, CZU) and your Wispr recording of the lecture on 9 Nov 2026. Lines marked \"recording\" were said in class but are not on the slides. Lines marked \"video extra\" come from the seismology video, which the teacher said you don't need to remember in detail."
});
})();
/* tap/hover explanations for bold words */
if(GEO.byId["t6"])GEO.byId["t6"].EXPL={
 "5 to 70 km": "How deep the crust's base lies; it varies with the type of crust.",
 "Gutenberg": "The name of the boundary between mantle and core.",
 "2900 km": "About how deep the mantle ends and the core begins.",
 "6378 km": "The distance from the Earth's surface to its centre.",
 "Drivers": "The energy and forces that power processes on Earth.",
 "How we know": "The sources of evidence about the Earth's inside.",
 "scale": "How big an area each field studies.",
 "focus": "What each field mainly looks at.",
 "next": "Structural geology and tectonics come in the lecture after this one.",
 "dynamic, interconnected system": "Everything is connected and constantly changing.",
 "Endo": "Start of 'endogenous': processes coming from inside the Earth.",
 "en": "As in 'enter': a hint that endo means inside.",
 "exo": "Start of 'exogenous': processes at and above the surface.",
 "ex": "As in 'exit': a hint that exo means outside.",
 "Remember": "The slide's reminder of the geothermal gradient from the last lecture.",
 "25 to 30 °C per km": "How fast temperature rises as you go down.",
 "layered structure": "The Earth is arranged in shells, which gravity sorted by density.",
 "erosion and transport": "Surface processes driven by gravity: wearing material away and carrying it.",
 "atmosphere and ocean currents": "Earth's spin influences how air and seawater circulate.",
 "reflect the chemical composition": "This way of dividing the Earth is based on what it contains.",
 "made of": "Chemical layers are defined by their material, not their behaviour.",
 "1. Crust": "The thin outer chemical layer, made of silicate rock.",
 "2. Mantle": "The middle chemical layer, made of ultramafic silicate rock called peridotite.",
 "3. Core": "The central chemical layer, mostly iron and nickel metal.",
 "Mohorovičić discontinuity (Moho)": "The surface where crust ends and mantle begins.",
 "crust/mantle": "The Moho separates these two layers.",
 "core/mantle": "The Gutenberg discontinuity separates these two layers.",
 "deepest borehole is about 12 km": "Even our deepest hole barely scratches the planet and never reached the mantle.",
 "four": "The number of kinds of evidence geologists use about the interior.",
 "drilling": "Boring into the ground to get rock samples.",
 "inside magma": "Rising magma carries these deep rock pieces to the surface.",
 "peridotite (dunite) in basalt": "A classic example of deep mantle rock found inside volcanic rock.",
 "diamond-bearing eclogite": "Another classic deep sample, a high-pressure rock that can hold diamonds.",
 "pieces of oceanic crust exposed on land": "Ophiolites let us study ocean floor, and even mantle, without drilling.",
 "same material (the solar nebula)": "Earth and these meteorites came from one cloud around the young Sun.",
 "same chemical composition": "So meteorites tell us what the whole Earth is made of.",
 "average": "A meteorite shows the Earth's overall mix, not one layer.",
 "high pressures and temperatures": "The deep-Earth conditions that lab machines imitate.",
 "Mathematical formulas": "Models calculate how materials behave where we cannot measure.",
 "reflect mechanical (rheological) behaviour": "This way of dividing the Earth is based on how layers deform.",
 "uppermost mantle": "The very top of the mantle, which is stiff like the crust.",
 "More rigid": "The mesosphere is stiffer than the soft layer above it.",
 "because of the higher pressure": "Greater squeezing keeps the inner core solid despite the same composition.",
 "rigid, plastic, rigid, liquid, rigid": "Behaviour of the five physical layers, listed from top to centre.",
 "lithosphere is not the crust": "The lithosphere is bigger: it includes some mantle too.",
 "plus": "The lithosphere is the crust and the top of the mantle together.",
 "physical": "These layers are defined by behaviour, not by what they contain.",
 "understand the composition and the mechanical behaviour": "The teacher wants both what each layer contains and how it behaves.",
 "two ways to split the Earth into layers": "One way is by material, the other by behaviour.",
 "what it is made of": "Chemical layers are separated by what material they contain.",
 "how it behaves": "Physical layers are separated by being rigid, plastic or liquid.",
 "descriptions": "These cards give a way of dividing, not a layer name.",
 "solid vs liquid": "Seismic waves reveal whether material deep down is solid or liquid.",
 "speed depends on rigidity and density": "Wave speed shows how stiff and how dense the material is.",
 "lower and higher seismic wave velocity": "Zones where waves travel slower or faster, used to map the mantle.",
 "compass": "Its needle shows the magnetic field at the surface.",
 "roughly align": "Magnetic poles are near the geographic poles, but not exactly on them.",
 "move": "The magnetic poles wander over time.",
 "reverse": "North and south magnetic poles can swap.",
 "liquid outer core": "The molten metal layer whose motion makes the magnetic field.",
 "electrical currents": "Moving liquid metal makes these, and they produce magnetism.",
 "moving, electrically conducting liquid": "What a natural generator needs to produce a magnetic field.",
 "liquid metal": "So the outer core must be molten metal.",
 "remember what is in the presentation": "Test material is the slides, not extra details from the video.",
 "only through solids": "S waves cannot travel through liquids or gases.",
 "outer core is liquid": "S waves stop there, which is the evidence for a liquid layer.",
 "2900 to 6378 km": "The depth range of the core, from mantle boundary to centre.",
 "Outer and inner core": "The core's two parts: liquid outside, solid inside.",
 "Ni-Fe alloy": "A mix of mostly iron with nickel.",
 "Dense": "The core packs far more mass into its volume than the mantle.",
 "10 to 13 g/cm³": "The core's density; the teacher said about 10 times that of water.",
 "Generates Earth's magnetic field": "The moving liquid outer core creates the planet's magnetism.",
 "No samples": "Nobody has ever collected a piece of the core.",
 "30 to 2900 km": "The approximate depth range of the mantle.",
 "mesosphere, asthenosphere": "Two physical layers that lie within the mantle.",
 "3.3 to 5.5 g/cm³": "The mantle's density, higher than the crust's but lower than the core's.",
 "Samples only from the uppermost (lithospheric) part": "We only have real rock pieces from the mantle's top part.",
 "mantle is rock": "The mantle is silicate rock, not metal, and mostly solid.",
 "core is metal": "The core, unlike the mantle, is iron and nickel.",
 "some": "We have a few mantle pieces, from its upper part only.",
 "no": "There are no core samples at all.",
 "The worksheet (high chance of being tested)": "The class sheet about layers, likely to appear in the test.",
 "granite, basalt, peridotite, Ni-Fe alloy, plastic, rigid, liquid": "The words used to label the layers on the class sheet.",
 "Moho with its depth": "Write the crust-mantle boundary together with how deep it is.",
 "Gutenberg discontinuity with its depth": "Write the mantle-core boundary together with how deep it is.",
 "Formed": "Where and how each kind of crust is created.",
 "All types": "Continental crust contains every rock family.",
 "Thickness": "How deep each type of crust is from top to bottom.",
 "Thin": "Oceanic crust is only a few kilometres deep.",
 "Thick": "Continental crust is much thicker than oceanic crust, about 35 km on average.",
 "Age": "How old the rocks of each crust type are.",
 "Young": "Oceanic crust is geologically recent, up to about 200 million years.",
 "Old": "Continental crust can be billions of years old.",
 "5 to 7 km": "The usual thickness of oceanic crust.",
 "5 to 7 km is the safer answer": "Use this value in the test, not the teacher's higher spoken figure.",
 "youngest": "The newest ocean floor is where it is being made, at the ridges.",
 "land sits on continental crust": "Light continental crust floats high, so it forms dry land.",
 "oldest continental regions": "The most ancient surviving parts of the continents.",
 "3.5 billion years": "The age the lecture gives for the oldest continental regions.",
 "Canada": "Where the lecture places the oldest continental regions.",
 "300 to 600 million years": "The main age range of the crust under the Bohemian Massif.",
 "from the sea floor down": "Order the layers starting at the ocean floor and going deeper.",
 "interconnected spheres": "The Earth works as linked parts that affect each other.",
 "constantly interact through the flow of matter and energy": "The spheres keep exchanging material and energy.",
 "lithosphere, asthenosphere and mesosphere are layers": "They are shells of the solid Earth, not Earth-system spheres."
};
/* extra lesson activities */
if(GEO.byId["t6"])GEO.byId["t6"].ACT=[
 {
  "step": "The three chemical layers",
  "type": "arrange",
  "title": "Chemical layers: surface at the top",
  "items": [
   "Crust",
   "Mantle",
   "Core"
  ]
 },
 {
  "step": "The five physical layers",
  "type": "arrange",
  "title": "Physical layers: surface at the top",
  "items": [
   "Lithosphere",
   "Asthenosphere",
   "Mesosphere",
   "Outer core",
   "Inner core"
  ]
 }
];
