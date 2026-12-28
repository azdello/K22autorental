export type Area = {
  slug: string;
  name: string;
  region: "west" | "north";
  blurb: string;
  near: string[];
};

// Suburbs we serve from the Cairnlea pickup point. Blurbs are kept factual
// and general so they stay true; nothing here promises delivery or timings.
export const AREAS: Area[] = [
  { slug: "cairnlea", name: "Cairnlea", region: "west", blurb: "Cairnlea is home base. Our pickup point is right here, so renters in the estate can be on the road within minutes of confirming.", near: ["deer-park", "st-albans", "caroline-springs", "delahey"] },
  { slug: "st-albans", name: "St Albans", region: "west", blurb: "St Albans sits right next to Cairnlea, so it is one of the easiest suburbs for a quick pickup.", near: ["cairnlea", "deer-park", "sunshine", "keilor"] },
  { slug: "deer-park", name: "Deer Park", region: "west", blurb: "Deer Park is our next-door neighbour in Melbourne's west, close to the Cairnlea pickup point.", near: ["cairnlea", "st-albans", "caroline-springs", "sunshine"] },
  { slug: "sunshine", name: "Sunshine", region: "west", blurb: "Sunshine is a busy west hub with a major train station, and a short trip from our Cairnlea pickup.", near: ["st-albans", "deer-park", "footscray", "albion"] },
  { slug: "caroline-springs", name: "Caroline Springs", region: "west", blurb: "Caroline Springs families and commuters can pick up from Cairnlea, just down the road.", near: ["cairnlea", "deer-park", "sydenham", "melton"] },
  { slug: "taylors-lakes", name: "Taylors Lakes", region: "north", blurb: "Taylors Lakes is on the north-west edge of the city, an easy run to our Cairnlea pickup.", near: ["keilor", "sydenham", "delahey", "st-albans"] },
  { slug: "keilor", name: "Keilor", region: "north", blurb: "Keilor renters can collect from Cairnlea and be back on the road quickly.", near: ["taylors-lakes", "st-albans", "tullamarine", "essendon"] },
  { slug: "sydenham", name: "Sydenham", region: "north", blurb: "Sydenham is a short drive from Cairnlea, handy for personal hire or work vehicles.", near: ["taylors-lakes", "caroline-springs", "sunbury", "keilor"] },
  { slug: "delahey", name: "Delahey", region: "west", blurb: "Delahey is a close neighbour to Cairnlea, so pickup is quick and simple.", near: ["cairnlea", "sydenham", "taylors-lakes", "st-albans"] },
  { slug: "melton", name: "Melton", region: "west", blurb: "Melton renters who need a reliable car can call us, confirm on the spot and collect from Cairnlea.", near: ["caroline-springs", "deer-park", "sydenham", "sunbury"] },
  { slug: "footscray", name: "Footscray", region: "west", blurb: "Footscray is close to the city and the train line, and a straightforward trip out to Cairnlea for pickup.", near: ["sunshine", "williamstown", "essendon", "albion"] },
  { slug: "albion", name: "Albion", region: "west", blurb: "Albion is a short hop from Sunshine and Cairnlea, so collecting a rental is easy.", near: ["sunshine", "st-albans", "footscray", "ardeer"] },
  { slug: "ardeer", name: "Ardeer", region: "west", blurb: "Ardeer renters can reach our Cairnlea pickup point without crossing the city.", near: ["sunshine", "albion", "deer-park", "st-albans"] },
  { slug: "werribee", name: "Werribee", region: "west", blurb: "Werribee is further out in the west, and a good fit for longer-term hire where you want a car for the month.", near: ["hoppers-crossing", "point-cook", "tarneit", "laverton"] },
  { slug: "hoppers-crossing", name: "Hoppers Crossing", region: "west", blurb: "Hoppers Crossing drivers can call us with dates and collect from Cairnlea.", near: ["werribee", "tarneit", "laverton", "point-cook"] },
  { slug: "tarneit", name: "Tarneit", region: "west", blurb: "Tarneit is one of the fastest-growing suburbs in the west, and plenty of households there need a second car or a work car.", near: ["truganina", "hoppers-crossing", "werribee", "caroline-springs"] },
  { slug: "truganina", name: "Truganina", region: "west", blurb: "Truganina is in the outer west, and we help renters there match a car to the job.", near: ["tarneit", "caroline-springs", "deer-park", "laverton"] },
  { slug: "point-cook", name: "Point Cook", region: "west", blurb: "Point Cook is a large coastal suburb in the west where a flexible rental is handy for commutes and family trips.", near: ["werribee", "altona", "laverton", "hoppers-crossing"] },
  { slug: "laverton", name: "Laverton", region: "west", blurb: "Laverton is a short run from the Western Ring Road, with simple access to our Cairnlea pickup.", near: ["altona", "point-cook", "hoppers-crossing", "sunshine"] },
  { slug: "altona", name: "Altona", region: "west", blurb: "Altona is by the bay in the west, and we cover it for personal and work rentals.", near: ["laverton", "williamstown", "point-cook", "footscray"] },
  { slug: "williamstown", name: "Williamstown", region: "west", blurb: "Williamstown renters can call us with their dates and collect from Cairnlea.", near: ["altona", "footscray", "laverton", "sunshine"] },
  { slug: "tullamarine", name: "Tullamarine", region: "north", blurb: "Tullamarine is right by Melbourne Airport, and plenty of drivers there need a reliable vehicle for work.", near: ["keilor", "broadmeadows", "essendon", "taylors-lakes"] },
  { slug: "essendon", name: "Essendon", region: "north", blurb: "Essendon is a well-connected north-west suburb, and a manageable trip to our Cairnlea pickup.", near: ["moonee-ponds", "tullamarine", "keilor", "pascoe-vale"] },
  { slug: "moonee-ponds", name: "Moonee Ponds", region: "north", blurb: "Moonee Ponds renters can lock in a car with one call and collect from Cairnlea.", near: ["essendon", "pascoe-vale", "footscray", "brunswick"] },
  { slug: "broadmeadows", name: "Broadmeadows", region: "north", blurb: "Broadmeadows drivers looking for taxi-ready or delivery-ready cars can call us directly.", near: ["tullamarine", "craigieburn", "roxburgh-park", "glenroy"] },
  { slug: "roxburgh-park", name: "Roxburgh Park", region: "north", blurb: "Roxburgh Park is in Melbourne's north, and we cover it for short and long-term hire.", near: ["craigieburn", "broadmeadows", "greenvale", "epping"] },
  { slug: "craigieburn", name: "Craigieburn", region: "north", blurb: "Craigieburn is a growing northern suburb where commuters and rideshare-minded drivers often need a car at short notice.", near: ["roxburgh-park", "broadmeadows", "greenvale", "epping"] },
  { slug: "greenvale", name: "Greenvale", region: "north", blurb: "Greenvale families and commuters can arrange a rental with a single phone call.", near: ["roxburgh-park", "craigieburn", "broadmeadows", "epping"] },
  { slug: "sunbury", name: "Sunbury", region: "north", blurb: "Sunbury is on the north-west fringe, a good match for longer rentals when you need a car for a few weeks or months.", near: ["sydenham", "melton", "taylors-lakes", "keilor"] },
  { slug: "glenroy", name: "Glenroy", region: "north", blurb: "Glenroy renters can call, confirm and collect from Cairnlea.", near: ["pascoe-vale", "broadmeadows", "essendon", "coburg"] },
  { slug: "pascoe-vale", name: "Pascoe Vale", region: "north", blurb: "Pascoe Vale is in Melbourne's inner north, and we cover it for personal and work hire.", near: ["glenroy", "essendon", "coburg", "moonee-ponds"] },
  { slug: "coburg", name: "Coburg", region: "north", blurb: "Coburg renters can ring us with their dates and vehicle type and we confirm straight away.", near: ["pascoe-vale", "brunswick", "preston", "glenroy"] },
  { slug: "brunswick", name: "Brunswick", region: "north", blurb: "Brunswick drivers who need a car for a weekend or a few months can arrange it in one call.", near: ["coburg", "moonee-ponds", "pascoe-vale", "preston"] },
  { slug: "preston", name: "Preston", region: "north", blurb: "Preston is in the north, and we cover it for personal use, delivery and taxi-ready rentals.", near: ["reservoir", "coburg", "thomastown", "brunswick"] },
  { slug: "reservoir", name: "Reservoir", region: "north", blurb: "Reservoir is a large northern suburb, and we cover it for both short-term and long-term hire.", near: ["preston", "thomastown", "lalor", "coburg"] },
  { slug: "thomastown", name: "Thomastown", region: "north", blurb: "Thomastown is in the north, and many drivers there need a reliable work vehicle.", near: ["lalor", "reservoir", "epping", "preston"] },
  { slug: "lalor", name: "Lalor", region: "north", blurb: "Lalor renters can call us for personal, delivery or taxi-ready hire.", near: ["thomastown", "epping", "reservoir", "mill-park"] },
  { slug: "epping", name: "Epping", region: "north", blurb: "Epping is a busy hub in the north, and we cover it for short and long-term rentals.", near: ["lalor", "thomastown", "mill-park", "craigieburn"] },
  { slug: "mill-park", name: "Mill Park", region: "north", blurb: "Mill Park renters can arrange a car by phone and collect from Cairnlea.", near: ["epping", "lalor", "bundoora", "thomastown"] },
  { slug: "bundoora", name: "Bundoora", region: "north", blurb: "Bundoora is home to students and commuters who often want a budget-friendly rental.", near: ["mill-park", "reservoir", "lalor", "preston"] },
];

export const bySlug = (s: string) => AREAS.find((a) => a.slug === s);
export const west = AREAS.filter((a) => a.region === "west");
export const north = AREAS.filter((a) => a.region === "north");
