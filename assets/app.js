(function () {
  "use strict";

  var MIN_YEAR = 1960, MAX_YEAR = 2026, STORE = "aral-observatory-notes-v1";
  var SHORE_1950S = [[43.643,60.941],[43.668,60.894],[43.675,60.864],[43.663,60.852],[43.643,60.852],[43.615,60.866],[43.597,60.861],[43.59,60.838],[43.589,60.812],[43.594,60.784],[43.61,60.775],[43.635,60.784],[43.652,60.784],[43.66,60.773],[43.643,60.757],[43.601,60.737],[43.59,60.722],[43.609,60.712],[43.611,60.689],[43.595,60.653],[43.591,60.628],[43.599,60.614],[43.591,60.588],[43.567,60.551],[43.568,60.53],[43.595,60.527],[43.614,60.517],[43.624,60.501],[43.62,60.491],[43.602,60.488],[43.598,60.477],[43.609,60.457],[43.603,60.446],[43.581,60.442],[43.577,60.435],[43.59,60.425],[43.595,60.412],[43.591,60.397],[43.6,60.391],[43.622,60.394],[43.633,60.388],[43.633,60.373],[43.62,60.358],[43.596,60.341],[43.589,60.33],[43.6,60.324],[43.594,60.293],[43.573,60.237],[43.569,60.195],[43.582,60.166],[43.564,60.152],[43.514,60.152],[43.484,60.144],[43.474,60.129],[43.471,60.107],[43.475,60.079],[43.485,60.064],[43.503,60.063],[43.507,60.035],[43.497,59.98],[43.485,59.947],[43.471,59.935],[43.466,59.915],[43.471,59.888],[43.465,59.862],[43.446,59.839],[43.439,59.82],[43.443,59.805],[43.433,59.792],[43.409,59.78],[43.396,59.762],[43.393,59.738],[43.403,59.728],[43.426,59.733],[43.443,59.722],[43.455,59.696],[43.493,59.674],[43.557,59.656],[43.599,59.65],[43.617,59.658],[43.629,59.687],[43.633,59.737],[43.641,59.756],[43.653,59.741],[43.686,59.577],[43.721,59.506],[43.773,59.47],[43.785,59.429],[43.756,59.383],[43.755,59.337],[43.783,59.292],[43.798,59.235],[43.799,59.167],[43.786,59.138],[43.758,59.146],[43.731,59.137],[43.705,59.112],[43.699,59.086],[43.719,59.061],[43.843,58.958],[43.899,58.887],[43.941,58.746],[43.938,58.712],[43.935,58.721],[43.918,58.785],[43.9,58.828],[43.884,58.848],[43.877,58.811],[43.84,58.799],[43.816,58.835],[43.806,58.914],[43.78,58.958],[43.751,58.98],[43.723,58.977],[43.701,58.955],[43.692,58.938],[43.694,58.924],[43.709,58.92],[43.736,58.927],[43.747,58.897],[43.743,58.829],[43.728,58.773],[43.691,58.695],[43.691,58.676],[43.696,58.677],[43.707,58.696],[43.715,58.698],[43.721,58.68],[43.71,58.598],[43.697,58.565],[43.68,58.548],[43.642,58.434],[43.639,58.401],[43.651,58.404],[43.683,58.379],[43.732,58.324],[43.858,58.314],[44.059,58.349],[44.187,58.328],[44.282,58.21],[44.308,58.199],[44.472,58.172],[44.545,58.192],[44.59,58.242],[44.63,58.253],[44.663,58.212],[44.723,58.181],[44.809,58.158],[44.907,58.174],[45.078,58.265],[45.096,58.288],[45.143,58.31],[45.218,58.331],[45.295,58.377],[45.373,58.447],[45.447,58.492],[45.514,58.511],[45.56,58.533],[45.584,58.557],[45.638,58.577],[45.721,58.594],[45.798,58.625],[45.868,58.672],[45.929,58.759],[46.008,58.981],[46.014,59.04],[46.006,59.065],[45.99,59.057],[45.978,59.074],[45.974,59.117],[45.984,59.157],[46.004,59.193],[46.019,59.245],[46.032,59.314],[46.028,59.365],[46.005,59.398],[45.982,59.409],[45.958,59.4],[45.945,59.385],[45.943,59.363],[45.92,59.328],[45.876,59.283],[45.831,59.258],[45.785,59.255],[45.774,59.269],[45.797,59.299],[45.809,59.348],[45.809,59.415],[45.855,59.462],[46.004,59.5],[46.028,59.495],[46.036,59.483],[46.028,59.464],[46.05,59.465],[46.102,59.487],[46.126,59.505],[46.122,59.521],[46.127,59.531],[46.141,59.537],[46.176,59.528],[46.231,59.504],[46.272,59.468],[46.299,59.419],[46.324,59.426],[46.348,59.488],[46.359,59.565],[46.352,59.688],[46.337,59.759],[46.309,59.801],[46.272,59.819],[46.232,59.82],[46.198,59.829],[46.176,59.852],[46.143,59.841],[46.108,59.838],[46.101,59.859],[46.123,59.901],[46.152,59.93],[46.188,59.947],[46.212,59.987],[46.224,60.05],[46.241,60.081],[46.264,60.081],[46.3,60.058],[46.351,60.012],[46.392,59.953],[46.445,59.847],[46.458,59.844],[46.47,59.856],[46.483,59.881],[46.497,59.892],[46.512,59.887],[46.522,59.854],[46.527,59.793],[46.537,59.78],[46.552,59.816],[46.555,59.844],[46.545,59.861],[46.552,59.876],[46.576,59.888],[46.598,59.937],[46.617,60.023],[46.713,60.225],[46.723,60.292],[46.709,60.325],[46.705,60.347],[46.711,60.366],[46.685,60.385],[46.625,60.404],[46.609,60.426],[46.636,60.45],[46.636,60.482],[46.604,60.521],[46.586,60.555],[46.586,60.585],[46.597,60.622],[46.635,60.666],[46.671,60.656],[46.706,60.593],[46.729,60.524],[46.74,60.449],[46.759,60.423],[46.787,60.444],[46.792,60.46],[46.773,60.472],[46.772,60.495],[46.79,60.53],[46.806,60.582],[46.799,60.678],[46.776,60.79],[46.744,60.872],[46.718,60.878],[46.696,60.867],[46.679,60.838],[46.647,60.813],[46.607,60.808],[46.561,60.829],[46.522,60.875],[46.5,60.947],[46.495,61.117],[46.506,61.152],[46.528,61.166],[46.562,61.157],[46.592,61.162],[46.62,61.18],[46.635,61.173],[46.636,61.141],[46.644,61.124],[46.658,61.121],[46.667,61.156],[46.672,61.228],[46.693,61.267],[46.731,61.274],[46.763,61.327],[46.788,61.425],[46.811,61.474],[46.832,61.474],[46.851,61.487],[46.866,61.513],[46.862,61.535],[46.837,61.551],[46.814,61.549],[46.79,61.53],[46.78,61.546],[46.783,61.598],[46.766,61.642],[46.729,61.677],[46.707,61.676],[46.699,61.637],[46.651,61.592],[46.505,61.499],[46.476,61.468],[46.46,61.441],[46.455,61.418],[46.461,61.397],[46.479,61.376],[46.444,61.359],[46.357,61.347],[46.308,61.333],[46.299,61.317],[46.304,61.303],[46.318,61.291],[46.314,61.276],[46.289,61.255],[46.27,61.249],[46.261,61.257],[46.249,61.25],[46.242,61.229],[46.224,61.22],[46.207,61.226],[46.188,61.225],[46.167,61.21],[46.143,61.18],[46.118,61.132],[46.112,61.082],[46.127,61.03],[46.127,60.969],[46.114,60.899],[46.098,60.888],[46.082,60.935],[46.061,60.966],[46.034,60.98],[46.021,60.999],[46.023,61.023],[46.01,61.028],[45.983,61.013],[45.961,61.018],[45.943,61.043],[45.927,61.042],[45.914,61.015],[45.907,61.028],[45.907,61.079],[45.894,61.094],[45.869,61.071],[45.858,61.036],[45.862,60.989],[45.847,60.977],[45.812,61.001],[45.78,60.996],[45.75,60.962],[45.737,60.934],[45.739,60.912],[45.726,60.896],[45.7,60.885],[45.669,60.894],[45.635,60.923],[45.639,60.952],[45.683,60.98],[45.706,61.005],[45.709,61.028],[45.717,61.038],[45.73,61.035],[45.733,61.049],[45.725,61.08],[45.731,61.102],[45.751,61.114],[45.744,61.126],[45.71,61.139],[45.687,61.169],[45.676,61.216],[45.658,61.249],[45.634,61.266],[45.615,61.268],[45.604,61.256],[45.59,61.254],[45.573,61.262],[45.56,61.25],[45.551,61.218],[45.533,61.204],[45.505,61.209],[45.489,61.225],[45.484,61.252],[45.457,61.285],[45.409,61.324],[45.364,61.378],[45.322,61.448],[45.272,61.48],[45.213,61.476],[45.175,61.48],[45.158,61.49],[45.157,61.519],[45.172,61.565],[45.169,61.594],[45.147,61.606],[45.144,61.624],[45.161,61.65],[45.182,61.668],[45.209,61.679],[45.205,61.687],[45.172,61.693],[45.163,61.707],[45.178,61.727],[45.179,61.756],[45.165,61.793],[45.154,61.804],[45.145,61.787],[45.146,61.769],[45.156,61.749],[45.146,61.734],[45.114,61.722],[45.097,61.707],[45.095,61.687],[45.083,61.678],[45.061,61.68],[45.046,61.689],[45.037,61.705],[45.02,61.71],[44.996,61.703],[45.016,61.723],[45.08,61.771],[45.091,61.796],[45.049,61.799],[45.032,61.834],[45.04,61.9],[45.039,61.935],[45.028,61.939],[45.02,61.933],[45.017,61.916],[45.001,61.909],[44.974,61.913],[44.968,61.906],[44.983,61.889],[44.991,61.864],[44.992,61.834],[44.983,61.821],[44.966,61.828],[44.958,61.82],[44.957,61.798],[44.944,61.77],[44.917,61.736],[44.896,61.722],[44.881,61.728],[44.867,61.716],[44.856,61.686],[44.859,61.662],[44.879,61.645],[44.868,61.629],[44.828,61.616],[44.814,61.592],[44.825,61.557],[44.807,61.521],[44.76,61.482],[44.743,61.457],[44.755,61.446],[44.744,61.426],[44.71,61.398],[44.687,61.356],[44.675,61.3],[44.658,61.266],[44.634,61.254],[44.636,61.239],[44.663,61.221],[44.67,61.18],[44.655,61.117],[44.642,61.111],[44.63,61.162],[44.621,61.175],[44.613,61.149],[44.599,61.135],[44.578,61.131],[44.576,61.12],[44.593,61.102],[44.59,61.08],[44.567,61.055],[44.538,61.064],[44.503,61.108],[44.466,61.122],[44.427,61.107],[44.415,61.126],[44.431,61.177],[44.425,61.202],[44.398,61.2],[44.386,61.185],[44.39,61.156],[44.367,61.146],[44.316,61.155],[44.303,61.152],[44.328,61.135],[44.339,61.12],[44.334,61.107],[44.293,61.102],[44.215,61.104],[44.216,61.086],[44.346,61.029],[44.366,61.033],[44.372,61.026],[44.362,61.008],[44.166,61.049],[44.147,61.046],[44.162,61.027],[44.166,61.001],[44.183,60.991],[44.214,60.996],[44.253,60.99],[44.299,60.973],[44.325,60.956],[44.329,60.937],[44.303,60.934],[44.247,60.947],[44.21,60.949],[44.191,60.94],[44.189,60.919],[44.205,60.886],[44.174,60.867],[44.099,60.863],[44.063,60.853],[44.065,60.839],[44.053,60.828],[44.027,60.82],[44.018,60.81],[44.024,60.797],[44.019,60.784],[44.003,60.77],[44.005,60.748],[44.025,60.719],[44.026,60.7],[44.006,60.692],[43.982,60.696],[43.955,60.712],[43.928,60.719],[43.899,60.716],[43.881,60.73],[43.874,60.763],[43.887,60.788],[43.92,60.807],[43.925,60.818],[43.9,60.824],[43.889,60.837],[43.891,60.86],[43.882,60.863],[43.861,60.846],[43.84,60.845],[43.819,60.859],[43.818,60.877],[43.839,60.897],[43.842,60.911],[43.828,60.918],[43.825,60.934],[43.834,60.96],[43.827,60.973],[43.803,60.972],[43.795,60.982],[43.802,61.002],[43.788,61.001],[43.753,60.977],[43.717,60.965],[43.679,60.964],[43.656,60.972],[43.649,60.988],[43.642,60.989],[43.634,60.973],[43.643,60.941]];

  var KINDS = {
    data:           { name: "Data",               def: "What an instrument measured or a record states. It names its source.",
                      shape: '<rect x="3" y="3" width="10" height="10" fill="currentColor"/>' },
    interpretation: { name: "Interpretation",     def: "One reading of the evidence. Another reader may see it otherwise.",
                      shape: '<path d="M8 1.2 14.8 8 8 14.8 1.2 8z" fill="currentColor"/>' },
    situated:       { name: "Situated knowledge", def: "What is known from being in the place: living there, working there, or visiting.",
                      shape: '<circle cx="8" cy="8" r="5.8" fill="currentColor"/>' },
    speculation:    { name: "Speculation",        def: "A question, or a proposal for what might be worth observing differently.",
                      shape: '<circle cx="8" cy="8" r="4.7" fill="none" stroke="currentColor" stroke-width="2.2"/>' }
  };
  var KIND_ORDER = ["data", "interpretation", "situated", "speculation"];
  function glyph(kind) {
    return '<svg class="g" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">' + KINDS[kind].shape + "</svg>";
  }

  var LENSES = {
    modis: {
      name: "MODIS Terra", start: 2000, end: 2026, pixel: 250, maxNative: 9,
      image: "One real day, 25 August of each year, clouds and all.",
      record: "Every day since 2000.",
      assumes: "That one day can stand for a year.",
      misses: "Anything smaller than 250 metres. Anything under cloud or dust. Everything before 2000.",
      dateLabel: function (y, day) { return day ? dayLabel(day) : "25 August " + y; },
      url: function (y, day) {
        return "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/" +
          (day || y + "-08-25") + "/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg";
      },
      attr: function () { return 'Imagery: <a href="https://earthdata.nasa.gov/gibs" target="_blank" rel="noopener">NASA GIBS</a>, MODIS Terra'; }
    },
    s2: {
      name: "Sentinel-2 cloudless", start: 2016, end: 2024, pixel: 10, maxNative: 13,
      image: "A whole year folded into one image: many passes merged, the clouds taken out.",
      record: "2016 to 2024, one image a year.",
      assumes: "That the clearest moments of a year add up to a true picture.",
      misses: "Seasons, floods and dust storms. Any single day. Everything before 2016.",
      dateLabel: function (y) { return "The year " + y + " as one image"; },
      url: function (y) {
        var id = y === 2016 ? "s2cloudless_3857" : "s2cloudless-" + y + "_3857";
        return "https://tiles.maps.eox.at/wmts/1.0.0/" + id + "/default/g/{z}/{y}/{x}.jpg";
      },
      attr: function (y) {
        return '<a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> by EOX IT Services GmbH (contains modified Copernicus Sentinel data ' + y + ")";
      }
    }
  };

  var NASA_2014 = { label: "NASA Earth Observatory, The Aral Sea Loses Its Eastern Lobe (2014)", url: "https://earthobservatory.nasa.gov/images/84437/the-aral-sea-loses-its-eastern-lobe" };
  var NASA_WOC  = { label: "NASA Earth Observatory, World of Change: Shrinking Aral Sea", url: "https://earthobservatory.nasa.gov/world-of-change/AralSea" };

  var SEEDS = [
    { id: "s1", lat: 45.0, lng: 60.35, r: 40000, kind: "data", blind: false, from: 2014, to: 2014, status: "seed",
      text: "On 19 August 2014, MODIS showed the eastern basin of the South Aral Sea completely dry, for the first time in modern history.",
      source: NASA_2014 },
    { id: "s2", lat: 44.05, lng: 60.75, r: 40000, kind: "data", blind: true, from: 1960, to: 1999, status: "seed",
      text: "The dashed line is the shore of the late 1950s. Neither lens here holds an image of it. When MODIS began to look, in 2000, the sea was already a fraction of that size.",
      source: NASA_WOC },
    { id: "s3", lat: 46.1, lng: 60.77, r: 10000, kind: "interpretation", blind: false, from: 2005, to: MAX_YEAR, status: "seed",
      text: "The Kok-Aral Dam, built in 2005, holds the water of the Syr Darya in the North Aral. The north came back faster than anyone expected. The same dam ended any hope of recovery for the south. Is that a rescue, or a choice of which sea to save? It depends on who you ask.",
      source: { label: "NASA Earth Observatory, Aral Sea Continues to Shrink (2009)", url: "https://science.nasa.gov/earth/earth-observatory/aral-sea-continues-to-shrink-39944/" } },
    { id: "s4", lat: 44.55, lng: 59.75, r: 40000, kind: "data", blind: true, from: 1960, to: MAX_YEAR, status: "seed",
      text: "Dust blowing from the exposed lakebed carries salt and farm chemicals, and became a public health hazard. A true-colour image can show a plume on the day it blows, and its hue hints at what it carries. It cannot show who breathes it.",
      review: "Corrected on 4 December 2026 after a comment by Jamie Banks, TROPOS. The first version said the image cannot show what is in the dust.",
      source: NASA_WOC },
    { id: "s5", lat: 43.77, lng: 59.03, r: 10000, kind: "situated", blind: true, from: 1960, to: MAX_YEAR, status: "call",
      text: "Wanted: a voice from Moynaq, Uzbekistan, once a fishing port. This map holds no words yet from the people who worked this shore, and no one else should write this note for them.",
      source: null },
    { id: "s7", lat: 45.5, lng: 60.6, r: 40000, kind: "interpretation", blind: true, from: 2016, to: 2024, status: "seed",
      text: "Change the lens to Sentinel-2 cloudless. Its picture of a year is stitched together from many different days, keeping only the cloud-free pieces. The eastern basin fills and empties with the Amu Darya, so one picture can join water from one month to dry ground from another. It may show a sea that nobody saw on any one day.",
      source: { label: "EOX, Sentinel-2 cloudless: how the mosaic is made", url: "https://s2maps.eu" } },
    { id: "s8", lat: 45.05, lng: 58.6, r: 40000, kind: "speculation", blind: false, from: 2000, to: MAX_YEAR, status: "seed",
      text: "What would a fishing cooperative measure, if the instrument were theirs to design? Most likely the salt in the water, since salt decides which fish can live. From orbit we only scratch the surface, literally: the camera records how far the water reaches, not what lives in it.",
      source: null }
  ];


  /* Four notes from one day on the northern shore, 1 June 2025. Places are approximate: the rings say so. */
  var VISIT = "Own visit with a local guide from Aralsk, 1 June 2025";
  var OPERATOR = { label: "WildTicket Asia, Akespe (Kyzylorda region)", url: "https://wildticketasia.com/1187-akespe-kyzylorda-region.html" };
  SEEDS.push(
    { id: "v1", lat: 46.92, lng: 61.25, r: 40000, kind: "situated", blind: true, from: 2025, to: 2025, day: "2025-06-01", status: "visitor", author: "Giorgio Vitale",
      text: "The road north-west of Aralsk crosses ground that used to be under water. Camels stand at a pool of mud. Small plants grow out of a crust of salt. I picked up seashells from dry ground and my heart stopped for a second.",
      source: { label: VISIT }, cap: "Former seabed north-west of Aralsk, 1 June 2025. Photos: Giorgio Vitale",
      photos: [{ f: "seabed-1", w: 840, h: 630, alt: "Camels standing and lying on flat grey ground beside a pool of mud, under a clear sky" },
               { f: "seabed-2", w: 630, h: 840, alt: "A small purple plant growing flat on cracked earth crusted with white salt" },
               { f: "seabed-3", w: 630, h: 840, alt: "An open hand holding five small ribbed seashells above dry ground" }] },
    { id: "v2", lat: 46.84, lng: 60.95, r: 40000, kind: "situated", blind: true, from: 2025, to: 2025, day: "2025-06-01", status: "visitor", author: "Giorgio Vitale",
      text: "At the Karasandyk hills the cliffs are the old shoreline. From the top, the water is a pale line far across a plain that was seabed. Bands of colour run along the canyon walls, far older than this disaster. Seen from here, the retreat of the sea looks inexorable, and tragic.",
      source: { label: VISIT }, cap: "Karasandyk hills, 1 June 2025. Photos: Giorgio Vitale",
      photos: [{ f: "karasandyk-1", w: 840, h: 472, alt: "View from a rocky cliff over a wide dry plain to a pale strip of water on the horizon" },
               { f: "karasandyk-2", w: 840, h: 630, alt: "A flat-topped cliff of pale banded rock rising from cracked dry ground" },
               { f: "karasandyk-3", w: 840, h: 630, alt: "A dry valley between banded cliffs, with a dark flat-topped butte on the left" }] },
    { id: "v3", lat: 46.66, lng: 60.78, r: 40000, kind: "situated", blind: false, from: 2025, to: 2025, day: "2025-06-01", status: "visitor", author: "Giorgio Vitale",
      text: "I visited what is called a ship graveyard. Only the bottoms of the last boats are left, lying in the grass with the water in sight behind them. Further along I stood in the sea itself, shallow and clear. Quiet and surreal.",
      source: { label: VISIT }, cap: "Shore of the North Aral Sea, 1 June 2025. Photos: Giorgio Vitale",
      photos: [{ f: "shore-1", w: 840, h: 473, alt: "The rusted bottom of a boat lying in dry grass, with the sea as a thin blue line behind it" },
               { f: "shore-2", w: 840, h: 630, alt: "Still, shallow water reaching to the horizon from a low muddy bank" },
               { f: "shore-3", w: 630, h: 840, alt: "Giorgio Vitale standing beside a large rusted piece of a ship’s hull on sandy ground" }] },
    { id: "v4", lat: 46.7836, lng: 60.505, r: 10000, kind: "situated", blind: true, from: 2025, to: 2025, day: "2025-06-01", status: "visitor", author: "Giorgio Vitale",
      text: "Aqespe was once a fishing village, like many along this coast, and a thriving trade sustained the people who lived there. The sea drew back, the dunes came, and people moved their houses to higher ground not far off. A short drive away, hot water pours into a stone basin. Local people come to bathe in the spring, which is said to be good for the bones.",
      source: OPERATOR, cap: "Old Aqespe and the hot spring nearby, 1 June 2025. Photos: Giorgio Vitale",
      photos: [{ f: "aqespe-5", w: 840, h: 630, alt: "An abandoned mud and reed house among sand dunes, with ruined walls, three trees and banded cliffs behind it" },
               { f: "aqespe-6", w: 840, h: 630, alt: "Inside an abandoned house: white plaster peeling off mud walls, a reed ceiling, and coils of blue pipe on a floor of sand" },
               { f: "aqespe-3", w: 840, h: 630, alt: "A bare sand dune with tufts of grass under a deep blue sky, where the old village stood" },
               { f: "aqespe-1", w: 840, h: 616, alt: "An old yellow truck half sunk in sand, with low ruined buildings and dunes behind it" },
               { f: "aqespe-4", w: 840, h: 630, alt: "Hot water pouring down a cone of stacked stones into a round stone basin on flat salty ground" }] },
    /* First outside note. Text word for word as sent; the author asked for "the least likely location". */
    { id: "i1", lat: 44.9, lng: 61.2, r: 40000, kind: "interpretation", blind: true, from: 2000, to: MAX_YEAR, status: "invited", author: "Eduardo Kac",
      text: "A person here is smaller than a pixel, and so is the particle of salt-laden dust drawn into a lung; the image can show where the sea went and has no resolution for the people its leaving reaches. The apparent permanence of geographical coordinates conceals the impermanence of place itself.",
      statusText: "An invited note, written from a distance and placed where the author asked: the least likely location",
      source: { label: "Sent by email, 28 November 2026" } },
    /* First note from a scientist. Text as sent on 4 December 2026; his reference is given as the source. */
    { id: "i2", lat: 44.1, lng: 59.9, r: 40000, kind: "data", blind: true, from: 2000, to: MAX_YEAR, status: "invited", author: "Dr Jamie Banks, Leibniz Institute for Tropospheric Research (TROPOS), Leipzig",
      text: "Winds over the new Aral Desert blow dust contaminated with salt and agricultural chemicals into the atmosphere, making the desert a major regional threat to human health. Satellite images can inform us about the presence and quantity of atmospheric dust, and even clues as to what it is composed of, but cannot show us dust obscured by clouds.",
      statusText: "An invited note from a scientist who studies this dust: written from research, not from the place",
      source: { label: "Banks, Heinold and Schepanski (2022), Journal of Geophysical Research: Atmospheres", url: "https://doi.org/10.1029/2022JD036618" } },
    /* First note from a resident. Spoken in Russian in a voice message on 14 December 2026, translated, and approved by the author for publication under his name. */
    { id: "i3", lat: 46.795, lng: 61.665, r: 10000, kind: "situated", blind: true, from: 2025, to: MAX_YEAR, status: "invited", author: "Akimzhan Satybayev, local guide, Aralsk",
      text: "Nothing has changed. The water goes away every day; there is little water. The fishermen catch fish while there are fish, but the water is leaving. But people live in Aralsk and in the villages.",
      statusText: "A note from a resident of Aralsk, spoken in Russian and translated into English",
      original: { lang: "ru", label: "Russian", text: "Ничего не изменилось. Вода каждый день уходит, воды мало. Рыбаки ловят рыбу, пока есть рыба, а вода уходит. Но люди живут в Аральске и в аулах." },
      source: { label: "Voice message, 14 December 2026" } }
  );

  var state = {
    lens: "modis", year: 2014,
    kinds: { data: true, interpretation: true, situated: true, speculation: true },
    view: "list", selected: null, placing: false, draft: null,
    mine: loadMine()
  };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function mark(kind) { var s = el("span"); s.innerHTML = glyph(kind); return s.firstChild; }
  function loadMine() {
    try { var raw = localStorage.getItem(STORE); var arr = raw ? JSON.parse(raw) : []; return Array.isArray(arr) ? arr : []; }
    catch (e) { return []; }
  }
  function saveMine() { try { localStorage.setItem(STORE, JSON.stringify(state.mine)); return true; } catch (e) { return false; } }
  function allNotes() { return SEEDS.concat(state.mine); }
  function numberOf(n) { var i = allNotes().indexOf(n) + 1; return (i < 10 ? "0" : "") + i; }
  function inYear(n) { return state.year >= n.from && state.year <= n.to; }
  function yearsLabel(n) {
    if (n.from === n.to) return String(n.from);
    return n.from + " to " + (n.to >= MAX_YEAR ? "today" : n.to);
  }
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function dayLabel(day) { var p = day.split("-"); return parseInt(p[2], 10) + " " + MONTHS[parseInt(p[1], 10) - 1] + " " + p[0]; }
  function selectedNote() { return allNotes().filter(function (x) { return x.id === state.selected; })[0] || null; }
  /* a note that knows its day shows the satellite image of that very day, while it is open */
  function noteDay() {
    var n = selectedNote();
    return (n && n.day && state.lens === "modis" && parseInt(n.day.slice(0, 4), 10) === state.year) ? n.day : null;
  }
  function radiusLabel(r) { return r <= 1000 ? "within 1 km" : r <= 10000 ? "within 10 km" : "within 40 km"; }
  function statusLabel(n) {
    if (n.status === "seed") return "One of the first seven notes, written for this study";
    if (n.status === "call") return "Open call: this note is waiting for its author";
    if (n.status === "visitor") return "A visitor’s note: one day in the place, not a life there";
    if (n.status === "invited") return n.statusText || "An invited note, written from a distance";
    return "Yours. Kept in this browser, not yet read by anyone else";
  }

  /* ---------- map ---------- */
  var map = L.map("map", {
    center: [45.05, 60.0], zoom: 7, minZoom: 5, maxZoom: 13,
    maxBounds: [[38, 50], [52, 70]], maxBoundsViscosity: 0.8,
    zoomControl: false, attributionControl: false
  });
  var attribution = L.control.attribution({ position: "bottomright", prefix: false }).addTo(map);
  L.control.scale({ imperial: false, position: "bottomright" }).addTo(map);
  L.control.zoom({ position: "bottomright" }).addTo(map);

  var tiles = null, currentAttr = null;
  var shore = L.polyline(SHORE_1950S, { color: "#F2F2F2", weight: 1.2, dashArray: "5 6", opacity: 0.95, interactive: false }).addTo(map);
  /* the part of the picture that stays clear of the name, the year and the controls */
  function clear() {
    var narrow = window.matchMedia("(max-width: 900px)").matches;
    return { paddingTopLeft: [narrow ? 24 : 290, narrow ? 110 : 90], paddingBottomRight: [70, narrow ? 190 : 240] };
  }
  function fit() { map.fitBounds(shore.getBounds(), clear()); }
  fit();
  attribution.addAttribution('Shoreline: <a href="https://www.naturalearthdata.com" target="_blank" rel="noopener">Natural Earth</a>');

  var noteLayer = L.layerGroup().addTo(map);
  var draftLayer = L.layerGroup().addTo(map);

  function hasImage() { var l = LENSES[state.lens]; return state.year >= l.start && state.year <= l.end; }

  function renderImagery() {
    var l = LENSES[state.lens], day = noteDay();
    if (tiles) { map.removeLayer(tiles); tiles = null; }
    if (currentAttr) { attribution.removeAttribution(currentAttr); currentAttr = null; }
    var box = $("absence");
    if (hasImage()) {
      tiles = L.tileLayer(l.url(state.year, day), { maxNativeZoom: l.maxNative, maxZoom: 13, minZoom: 5 }).addTo(map);
      tiles.bringToBack();
      currentAttr = l.attr(state.year);
      attribution.addAttribution(currentAttr);
      box.hidden = true;
    } else {
      box.hidden = state.placing;
      if (state.year < l.start) {
        $("absence-title").textContent = l.name + " begins in " + l.start + ".";
        $("absence-text").textContent = "In " + state.year + " this sea was known from boats, shore stations and maps, not from this satellite.";
      } else {
        $("absence-title").textContent = "The series ends in " + l.end + ".";
        $("absence-text").textContent = "This prototype holds no " + l.name + " image for " + state.year + ".";
      }
    }
    $("year-out").textContent = state.year;
    $("year-lb").textContent = !hasImage() ? "No image" : day ? "Image of the day of this note" : "Image";
    $("year-sub").textContent = hasImage() ? l.dateLabel(state.year, day) : "Not in this lens";
    var span = MAX_YEAR - MIN_YEAR, t = $("track");
    t.style.setProperty("--a", ((l.start - MIN_YEAR) / span * 100) + "%");
    t.style.setProperty("--b", ((l.end - MIN_YEAR) / span * 100) + "%");
  }

  function renderLens() {
    var l = LENSES[state.lens];
    var btns = document.querySelectorAll("[data-lens]");
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute("aria-pressed", String(btns[i].dataset.lens === state.lens));
    $("lens-name").textContent = l.name;
    var f = $("facts"); f.textContent = "";
    [["Shows", l.image], ["Remembers", l.record], ["Assumes", l.assumes], ["Leaves out", l.misses]].forEach(function (row) {
      var d = el("div"); d.appendChild(el("dt", null, row[0])); d.appendChild(el("dd", null, row[1])); f.appendChild(d);
    });
    var side = Math.max(3, Math.round(76 * l.pixel / 250));
    $("px-inner").style.width = side + "px"; $("px-inner").style.height = side + "px";
    $("px-inner").parentNode.className = "px-box" + (l.pixel < 250 ? " fine" : "");
    var p = $("px-text"); p.textContent = "";
    p.appendChild(el("b", null, "One pixel holds " + l.pixel + " metres of ground"));
    p.appendChild(document.createTextNode(l.pixel === 250
      ? "Everything inside this square becomes a single colour: a fishing boat, a well, a saxaul shrub."
      : "The white corner is one Sentinel-2 pixel, set inside one MODIS pixel. It takes 625 of them to fill the square."));
    renderZoomline();
  }

  function renderZoomline() {
    var l = LENSES[state.lens], c = map.getCenter();
    var mpp = 156543.03392 * Math.cos(c.lat * Math.PI / 180) / Math.pow(2, map.getZoom());
    var txt = "From here, one point on your screen covers about " + Math.round(mpp) + " metres of ground. ";
    txt += mpp >= l.pixel ? "The satellite saw more than you see now." : "You are now looking closer than the satellite could.";
    $("zoomline").textContent = txt;
  }

  function drawNote(n, group, draft) {
    var faded = !draft && !inYear(n), sel = !draft && state.selected === n.id;
    L.circle([n.lat, n.lng], {
      radius: n.r, color: "#F2F2F2", weight: sel ? 1.8 : 1, dashArray: n.blind ? "2 5" : null,
      fillColor: "#F2F2F2", fillOpacity: n.blind ? 0 : (sel ? 0.14 : 0.07),
      opacity: faded ? 0.22 : (sel ? 1 : 0.75), interactive: false
    }).addTo(group);
    var label = draft ? "" : "<b>" + numberOf(n) + "</b>";
    var m = L.marker([n.lat, n.lng], {
      icon: L.divIcon({ className: "mk" + (faded ? " off" : "") + (sel ? " sel" : ""), html: "<span>" + glyph(n.kind) + label + "</span>", iconSize: [18, 18], iconAnchor: [9, 9] }),
      interactive: !draft, keyboard: !draft,
      title: draft ? "" : "Note " + numberOf(n) + ", " + KINDS[n.kind].name + (n.blind ? ", blind spot" : ""),
      zIndexOffset: sel ? 1000 : 0
    }).addTo(group);
    if (!draft) m.on("click", function () { if (!state.placing) showDetail(n.id); });
  }

  function renderNotes() {
    noteLayer.clearLayers();
    var notes = allNotes().filter(function (n) { return state.kinds[n.kind]; });
    notes.slice().sort(function (a, b) { return b.r - a.r; }).forEach(function (n) { drawNote(n, noteLayer, false); });

    var chips = $("chips"); chips.textContent = "";
    KIND_ORDER.forEach(function (key) {
      var c = el("button", "pill"); c.type = "button";
      c.setAttribute("aria-pressed", String(state.kinds[key]));
      var total = allNotes().filter(function (n) { return n.kind === key; }).length;
      c.appendChild(mark(key)); c.appendChild(document.createTextNode(KINDS[key].name + " " + total));
      c.addEventListener("click", function () { state.kinds[key] = !state.kinds[key]; renderNotes(); });
      chips.appendChild(c);
    });

    var list = $("list"); list.textContent = "";
    notes.forEach(function (n) {
      var li = el("li"), b = el("button", "row" + (inYear(n) ? "" : " off")); b.type = "button";
      b.appendChild(el("span", "n", numberOf(n)));
      var body = el("span"), meta = el("span", "meta");
      meta.appendChild(mark(n.kind)); meta.appendChild(el("span", null, KINDS[n.kind].name));
      if (n.blind) meta.appendChild(el("span", null, "· Blind spot"));
      if (n.status === "mine") meta.appendChild(el("span", null, "· Yours"));
      if (n.status === "call") meta.appendChild(el("span", null, "· Open call"));
      if (n.status === "visitor") meta.appendChild(el("span", null, "· Visit"));
      if (n.status === "invited") meta.appendChild(el("span", null, "· Invited"));
      if (n.review) meta.appendChild(el("span", null, "· Corrected"));
      if (n.photos) meta.appendChild(el("span", null, "· " + n.photos.length + " photos"));
      meta.appendChild(el("span", "yrs", yearsLabel(n)));
      body.appendChild(meta); body.appendChild(el("span", "txt", n.text));
      b.appendChild(body);
      b.addEventListener("click", function () { showDetail(n.id); });
      li.appendChild(b); list.appendChild(li);
    });
    var here = notes.filter(inYear).length;
    $("count").textContent = here + " of " + notes.length + " speak about " + state.year;
    $("list-hint").textContent = notes.length === 0 ? "No notes match. Turn a kind back on above."
      : here < notes.length ? "Greyed notes speak about other years. Open one to go to its year." : "";
    $("mine-tools").hidden = state.mine.length === 0;
  }

  /* ---------- views ---------- */
  function setView(v) {
    state.view = v;
    $("view-list").hidden = v !== "list";
    $("view-detail").hidden = v !== "detail";
    $("view-form").hidden = v !== "form";
    $("panel").scrollTop = 0;
  }

  function showDetail(id) {
    var n = allNotes().filter(function (x) { return x.id === id; })[0]; if (!n) return;
    state.selected = id;
    if (!inYear(n)) { state.year = Math.min(Math.max(n.from, MIN_YEAR), MAX_YEAR); $("year").value = state.year; }
    renderImagery();
    var k = KINDS[n.kind];
    var kl = $("d-kind"); kl.textContent = "";
    kl.appendChild(el("span", "n", numberOf(n))); kl.appendChild(mark(n.kind)); kl.appendChild(el("span", null, k.name));
    if (n.blind) kl.appendChild(el("span", null, "· Blind spot"));
    $("d-body").textContent = n.text;
    var shots = $("d-shots"); shots.textContent = ""; shots.hidden = !n.photos;
    if (n.photos) {
      n.photos.forEach(function (ph, i) {
        var b = el("button", "shot"); b.type = "button";
        b.setAttribute("aria-label", "View photograph " + (i + 1) + " of " + n.photos.length + ": " + ph.alt);
        var im = el("img"); im.src = "/assets/photos/" + ph.f + "-s.jpg"; im.alt = ""; im.width = ph.w; im.height = ph.h; im.loading = "lazy";
        b.appendChild(im); b.addEventListener("click", function () { openViewer(n, i); }); shots.appendChild(b);
      });
      shots.appendChild(el("figcaption", null, n.cap));
    }
    var dl = $("d-meta"); dl.textContent = "";
    function row(a, node) { var d = el("div"); d.appendChild(el("dt", null, a)); var dd = el("dd"); if (typeof node === "string") dd.textContent = node; else dd.appendChild(node); d.appendChild(dd); dl.appendChild(d); }
    if (n.original) { var og = el("span", null, n.original.text); og.lang = n.original.lang; row("In " + n.original.label, og); }
    row("Kind", k.def);
    row(n.day ? "Day" : "Years", n.day ? dayLabel(n.day) : yearsLabel(n));
    row("Place", n.lat.toFixed(2) + "° N, " + n.lng.toFixed(2) + "° E, " + radiusLabel(n.r));
    if (n.source && n.source.url) {
      var a = el("a", null, n.source.label || n.source.url); a.href = n.source.url; a.target = "_blank"; a.rel = "noopener";
      a.appendChild(el("span", "sr-only", " (opens in a new tab)")); row("Source", a);
    } else if (n.source && n.source.label) row("Source", n.source.label);
    else row("Source", "No source given");
    if (n.author) row("Author", n.author);
    row("Status", statusLabel(n));
    if (n.review) row("Review", n.review);
    var tools = $("d-tools"); tools.textContent = "";
    if (n.status === "mine") {
      var del = el("button", "btn warn", "Delete this note"); del.type = "button"; var armed = false;
      del.addEventListener("click", function () {
        if (!armed) { armed = true; del.textContent = "Click again to delete for good"; return; }
        state.mine = state.mine.filter(function (x) { return x.id !== n.id; }); saveMine();
        state.selected = null; setView("list"); renderNotes();
      });
      tools.appendChild(del);
    }
    setView("detail"); renderNotes();
    /* go to the note's place: close enough to see its ring, never closer than the lens can show */
    var o = clear(); o.maxZoom = 10; o.animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.fitBounds(L.latLng(n.lat, n.lng).toBounds(n.r * 3), o);
  }

  function startPlacing() {
    state.placing = true; state.selected = null;
    $("stage").classList.add("placing"); $("placing").hidden = false; $("absence").hidden = true;
    renderNotes(); $("stage").scrollIntoView({ block: "nearest" });
  }
  function stopPlacing() {
    state.placing = false; $("stage").classList.remove("placing"); $("placing").hidden = true;
    if (!hasImage()) $("absence").hidden = false;
  }
  function cancelDraft() { state.draft = null; draftLayer.clearLayers(); stopPlacing(); setView("list"); renderNotes(); }
  function picked(name) { var r = document.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : null; }

  function renderDraft() {
    var kind = picked("f-kind") || "data";
    $("f-kind-hint").textContent = KINDS[kind].def;
    draftLayer.clearLayers(); if (!state.draft) return;
    drawNote({ lat: state.draft.lat, lng: state.draft.lng, r: Number(picked("f-r")), kind: kind, blind: picked("f-blind") === "1" }, draftLayer, true);
  }

  map.on("click", function (e) {
    if (!state.placing) return;
    state.draft = { lat: e.latlng.lat, lng: e.latlng.lng };
    stopPlacing();
    $("form").reset(); $("f-err").textContent = "";
    $("f-from").value = state.year; $("f-to").value = state.year;
    setView("form"); renderDraft(); $("f-text").focus();
  });
  map.on("zoomend moveend", renderZoomline);

  /* ---------- form ---------- */
  (function buildKinds() {
    var box = $("f-kinds"), about = $("about-kinds");
    KIND_ORDER.forEach(function (key, i) {
      var k = KINDS[key], lab = el("label", "chip");
      var inp = el("input"); inp.type = "radio"; inp.name = "f-kind"; inp.value = key; inp.id = "f-kind-" + key; if (i === 0) inp.defaultChecked = true;
      var face = el("span"); face.appendChild(mark(key)); face.appendChild(document.createTextNode(k.name));
      lab.appendChild(inp); lab.appendChild(face); box.appendChild(lab);
      var d = el("div"), dt = el("dt"); dt.appendChild(mark(key)); dt.appendChild(document.createTextNode(k.name));
      d.appendChild(dt); d.appendChild(el("dd", null, k.def)); about.appendChild(d);
    });
  })();
  $("form").addEventListener("change", function (e) { if (e.target && e.target.type === "radio") renderDraft(); });

  $("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = $("f-text").value.trim(), from = parseInt($("f-from").value, 10), to = parseInt($("f-to").value, 10);
    if (!text) { $("f-err").textContent = "Write the note first: one or two sentences is enough."; $("f-text").focus(); return; }
    if (isNaN(from) || isNaN(to)) { $("f-err").textContent = "Give both years. Use the same year twice for a single year."; return; }
    if (to < from) { $("f-err").textContent = "The “to” year is before the “from” year. Swap them."; return; }
    if (!state.draft) { $("f-err").textContent = "The place got lost. Cancel and click the map again."; return; }
    var src = $("f-source").value.trim(), note = {
      id: "m" + Date.now().toString(36), lat: +state.draft.lat.toFixed(4), lng: +state.draft.lng.toFixed(4),
      r: Number(picked("f-r")), kind: picked("f-kind"), blind: picked("f-blind") === "1", from: from, to: to, text: text,
      source: src ? (/^https?:\/\//i.test(src) ? { label: src, url: src } : { label: src }) : null,
      author: $("f-author").value.trim() || null, status: "mine", created: new Date().toISOString()
    };
    state.mine.push(note); var ok = saveMine();
    state.draft = null; draftLayer.clearLayers(); state.kinds[note.kind] = true;
    showDetail(note.id);
    if (!ok) $("status").textContent = "This browser would not save the note. It will be gone when you close the page: copy it now.";
  });

  /* ---------- controls ---------- */
  $("year").addEventListener("input", function () { state.year = parseInt(this.value, 10); renderImagery(); renderNotes(); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-lens]"), function (b) {
    b.addEventListener("click", function () { state.lens = b.dataset.lens; renderLens(); renderImagery(); });
  });
  $("add").addEventListener("click", startPlacing);
  $("cancel-place").addEventListener("click", cancelDraft);
  $("form-back").addEventListener("click", cancelDraft);
  $("detail-back").addEventListener("click", function () { state.selected = null; setView("list"); renderImagery(); renderNotes(); fit(); });

  /* ---------- photographs ---------- */
  var view = { note: null, i: 0 }, viewer = $("viewer");
  function paintViewer() {
    var ph = view.note.photos[view.i], many = view.note.photos.length > 1;
    $("v-img").src = "/assets/photos/" + ph.f + ".jpg"; $("v-img").alt = ph.alt;
    $("v-cap").textContent = view.note.cap;
    $("v-count").textContent = many ? (view.i + 1) + " / " + view.note.photos.length : "";
    $("v-prev").hidden = !many; $("v-next").hidden = !many;
  }
  function stepViewer(d) { var n = view.note.photos.length; view.i = (view.i + d + n) % n; paintViewer(); }
  function openViewer(n, i) { view.note = n; view.i = i; paintViewer(); if (viewer.showModal) viewer.showModal(); else viewer.setAttribute("open", ""); }
  $("v-close").addEventListener("click", function () { if (viewer.close) viewer.close(); else viewer.removeAttribute("open"); });
  $("v-prev").addEventListener("click", function () { stepViewer(-1); });
  $("v-next").addEventListener("click", function () { stepViewer(1); });
  viewer.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") stepViewer(-1);
    if (e.key === "ArrowRight") stepViewer(1);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && state.placing) cancelDraft(); });

  function exportJSON() {
    return JSON.stringify({ observatory: "Aral Sea Observatory (prototype)", exported: new Date().toISOString(), notes: state.mine }, null, 2);
  }
  $("copy").addEventListener("click", function () {
    var done = function () { $("status").textContent = "Copied " + state.mine.length + " note" + (state.mine.length === 1 ? "" : "s") + ". Paste them into an email to send them in."; };
    var fail = function () { $("status").textContent = "Copying was blocked by the browser. Use Download instead."; };
    try { navigator.clipboard.writeText(exportJSON()).then(done, fail); } catch (err) { fail(); }
  });
  $("download").addEventListener("click", function () {
    try {
      var url = URL.createObjectURL(new Blob([exportJSON()], { type: "application/json" }));
      var a = document.createElement("a"); a.href = url; a.download = "aral-observatory-notes.json";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      $("status").textContent = "Saved aral-observatory-notes.json.";
    } catch (err) { $("status").textContent = "The download was blocked. Use Copy instead."; }
  });

  var dlg = $("about");
  $("about-open").addEventListener("click", function () {
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    $("about-h").focus({ preventScroll: true }); dlg.scrollTop = 0;
  });
  $("about-close").addEventListener("click", function () { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); });

  renderLens(); renderImagery(); renderNotes();
  window.addEventListener("resize", function () { map.invalidateSize(); });
})();
